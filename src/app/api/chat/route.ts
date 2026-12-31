import { NextRequest, NextResponse } from "next/server";
import { google } from "@ai-sdk/google";
import { streamText } from "ai";
import { getClinicConfig } from "@/config/clinic.config";
import { buildClinicSystemPrompt } from "@/lib/ai/system-prompt";
import { buildBookingTools } from "@/lib/ai/tools";
import { getAvailableSlots, logChatLead } from "@/lib/supabase/queries";

export const maxDuration = 30;

function detectArabic(text: string): boolean {
  return /[\u0600-\u06FF]/.test(text);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages = Array.isArray(body.messages) ? body.messages : [];
    const clinic = getClinicConfig(body.clinicSlug);

    const lastUserMessage =
      [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
    const isAr = detectArabic(String(lastUserMessage));
    const detectedLang: "en" | "ar" = isAr ? "ar" : "en";

    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
    const hasGeminiKey = Boolean(apiKey && !apiKey.includes("your-gemini-api-key"));

    if (!hasGeminiKey) {
      // Deterministic bilingual demo fallback when Gemini API key is not configured yet
      const today = new Date().toISOString().split("T")[0];
      const slots = await getAvailableSlots(clinic, today);
      const openSlots = slots.filter((s) => s.available).slice(0, 3);
      const slotLabels = openSlots.map((s) => s.label).join(" • ");

      await logChatLead({
        clinicId: clinic.id,
        inquirySummary: String(lastUserMessage).slice(0, 140),
        detectedLang,
        status: "qualified",
      });

      const lower = String(lastUserMessage).toLowerCase();
      let reply = "";

      if (isAr) {
        if (lower.includes("تأمين") || lower.includes("بوبا") || lower.includes("تعاونية")) {
          reply = `نعم، نقبل في ${clinic.name.ar} (${clinic.district.ar}) كبرى شركات التأمين الطبي: ${clinic.acceptedInsurance.join("، ")}. هل تود حجز موعد فحص اليوم؟ أقرب المواعيد المتاحة: ${slotLabels}`;
        } else if (lower.includes("سعر") || lower.includes("أسعار") || lower.includes("زراعة") || lower.includes("هوليوود")) {
          reply = `أسعارنا في ${clinic.name.ar} تبدأ من:\n• زراعة الأسنان: ٣,٥٠٠ ر.س\n• ابتسامة هوليوود: ٩٥٠ ر.س\n• تبييض الليزر: ٧٥٠ ر.س\nالمواعيد المتاحة اليوم: ${slotLabels}`;
        } else {
          reply = `أهلاً بك في ${clinic.name.ar} (${clinic.district.ar})! 🌿\nالمواعيد المسائية المتاحة اليوم: ${slotLabels}.\nيمكنك الضغط على أي وقت للحجز الفوري أو إرسال اسمك ورقم جوالك (+966) لتأكيد الموعد.`;
        }
      } else {
        if (lower.includes("insurance") || lower.includes("bupa") || lower.includes("tawuniya")) {
          reply = `Yes! ${clinic.name.en} (${clinic.district.en}) accepts ${clinic.acceptedInsurance.join(", ")}. Today's open evening slots: ${slotLabels}.`;
        } else if (lower.includes("price") || lower.includes("sar") || lower.includes("implant") || lower.includes("veneer")) {
          const list = clinic.services
            .slice(0, 4)
            .map((s) => `• ${s.title.en}: from SAR ${s.priceFromSar}`)
            .join("\n");
          reply = `Here are our starting SAR prices at ${clinic.name.en}:\n${list}\n\nOpen slots today: ${slotLabels}.`;
        } else {
          reply = `Welcome to ${clinic.name.en} (${clinic.district.en})! Today's live available slots are: ${slotLabels}. Click a slot below or click "Book Appointment" to confirm in 30 seconds.`;
        }
      }

      return NextResponse.json({
        mode: "demo-fallback",
        role: "assistant",
        content: reply,
        suggestedSlots: openSlots,
      });
    }

    const result = streamText({
      model: google("gemini-3.5-flash-lite"),
      system: buildClinicSystemPrompt(clinic),
      messages,
      tools: buildBookingTools(clinic, detectedLang),
      maxSteps: 4,
    });

    return result.toDataStreamResponse();
  } catch {
    return NextResponse.json(
      { error: "Unable to process chat request" },
      { status: 500 }
    );
  }
}
