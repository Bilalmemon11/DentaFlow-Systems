"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Bot, Send, Sparkles, X, Calendar } from "lucide-react";
import type { ClinicPreset } from "@/config/types";

interface ChatMsg {
  id: string;
  role: "user" | "assistant";
  content: string;
  suggestedSlots?: { time: string; label: string }[];
}

interface ChatWidgetProps {
  clinic: ClinicPreset;
  locale: "en" | "ar";
  open: boolean;
  onToggle: (open: boolean) => void;
  onBookSlot: (time?: string) => void;
  initialPrompt?: string;
}

export function ChatWidget({
  clinic,
  locale,
  open,
  onToggle,
  onBookSlot,
}: ChatWidgetProps) {
  const t = useTranslations("chatbot");
  const isAr = locale === "ar";
  const clinicName = isAr ? clinic.name.ar : clinic.name.en;

  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: "welcome",
      role: "assistant",
      content: t("welcome", { clinicName }),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const quickChips = t.raw("quickChips") as string[];

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clinicSlug: clinic.slug,
          messages: nextHistory.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const contentType = res.headers.get("content-type") || "";
      if (contentType.includes("application/json")) {
        const data = await res.json();
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            content: data.content || "How can I assist you?",
            suggestedSlots: data.suggestedSlots,
          },
        ]);
      } else {
        // Handle AI SDK data stream text chunks
        const raw = await res.text();
        const textLines = raw
          .split("\n")
          .filter((l) => l.startsWith("0:"))
          .map((l) => {
            try {
              return JSON.parse(l.slice(2));
            } catch {
              return "";
            }
          })
          .join("");

        const fallbackMsg = isAr
          ? "عذراً، واجهنا مشكلة مؤقتة في الاتصال. يمكنك الحجز مباشرة عبر زر احجز موعدك."
          : "Sorry, there was a temporary AI connection issue. You can book directly using the Book Appointment button.";

        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            content: textLines.trim() || fallbackMsg,
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content: isAr
            ? "عذراً، حدث خطأ مؤقت. يمكنك الحجز مباشرة عبر زر احجز موعدك."
            : "Sorry, there was a temporary connection issue. You can book directly using the Book Appointment button.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => onToggle(true)}
        className="fixed bottom-5 end-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#00685F] px-5 py-3.5 text-sm font-semibold text-white shadow-floating transition hover:scale-105 hover:bg-[#0D9488]"
      >
        <Sparkles className="h-4 w-4" />
        <span>{t("title")}</span>
        <span className="h-2 w-2 animate-pulse rounded-full bg-[#6BD8CB]" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 end-5 z-50 flex h-[540px] w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-lg border border-[#E2E8F0] bg-white shadow-floating">
      {/* Header */}
      <div className="flex items-center justify-between bg-[#00685F] px-4 py-3.5 text-white">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h4 className="font-display text-sm font-bold">{t("title")}</h4>
            <p className="flex items-center gap-1.5 text-[11px] text-[#D0F9F2]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
              {t("subtitle")}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onToggle(false)}
          className="rounded-md p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto bg-[#F8FAFC] p-4">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${
              m.role === "user" ? "items-end" : "items-start"
            }`}
          >
            <div
              className={`max-w-[85%] whitespace-pre-line rounded-lg px-3.5 py-2.5 text-sm leading-relaxed ${
                m.role === "user"
                  ? "bg-[#00685F] text-white"
                  : "border border-[#E2E8F0] bg-white text-[#0F172A]"
              }`}
            >
              {m.content}
            </div>

            {m.suggestedSlots && m.suggestedSlots.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {m.suggestedSlots.map((slot) => (
                  <button
                    key={slot.time}
                    type="button"
                    onClick={() => onBookSlot(slot.time)}
                    className="tabular-nums inline-flex items-center gap-1 rounded-full border border-[#0D9488] bg-[#E6F4F0] px-3 py-1 text-xs font-semibold text-[#00685F] hover:bg-[#00685F] hover:text-white"
                  >
                    <Calendar className="h-3 w-3" />
                    {t("bookSlot", { time: slot.label })}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs text-[#64748B]">
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#0D9488]" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#0D9488] delay-75" />
            <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#0D9488] delay-150" />
          </div>
        )}
      </div>

      {/* Quick Chips */}
      <div className="flex gap-1.5 overflow-x-auto border-t border-[#E2E8F0] bg-white px-3 py-2">
        {quickChips.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => sendMessage(chip)}
            className="shrink-0 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-[11px] font-medium text-[#475569] transition hover:border-[#0D9488] hover:text-[#00685F]"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="flex items-center gap-2 border-t border-[#E2E8F0] bg-white p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t("placeholder")}
          className="flex-1 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#0F172A] focus:border-[#0D9488] focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label={t("send")}
          className="flex h-9 w-9 items-center justify-center rounded-md bg-[#00685F] text-white transition hover:bg-[#0D9488] disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
