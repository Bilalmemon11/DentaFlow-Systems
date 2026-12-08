import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getClinicConfig } from "@/config/clinic.config";
import { updateAppointmentStatus } from "@/lib/supabase/queries";

const recallSchema = z.object({
  clinicSlug: z.string().optional(),
  appointmentId: z.string().min(1),
  type: z.enum(["24h", "2h", "6m_recall"]),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = recallSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
    }

    const clinic = getClinicConfig(parsed.data.clinicSlug);
    const flags =
      parsed.data.type === "24h"
        ? { reminder_24h_sent: true }
        : parsed.data.type === "2h"
        ? { reminder_2h_sent: true }
        : undefined;

    const ok = await updateAppointmentStatus(
      clinic.id,
      parsed.data.appointmentId,
      "reminder_sent",
      flags
    );

    return NextResponse.json({ ok, type: parsed.data.type });
  } catch {
    return NextResponse.json({ ok: false, error: "Failed to mark reminder sent" }, { status: 500 });
  }
}
