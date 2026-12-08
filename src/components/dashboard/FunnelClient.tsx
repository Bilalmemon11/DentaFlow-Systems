"use client";

import { useState } from "react";
import { ArrowRight, ArrowLeft, Bot, Globe, UserPlus } from "lucide-react";
import type { ClinicPreset } from "@/config/types";
import type { AppointmentStatus } from "@/lib/supabase/types";
import { formatKsaPhoneDisplay } from "@/lib/utils";
import { AdminShell } from "./AdminShell";
import { useClinicDashboard } from "./useClinicDashboard";

const STAGES: { key: AppointmentStatus; en: string; ar: string; color: string }[] = [
  { key: "new_lead", en: "New AI / Web Lead", ar: "عميل جديد", color: "border-t-[#3B82F6]" },
  { key: "booked", en: "Appointment Booked", ar: "تم الحجز", color: "border-t-[#00685F]" },
  { key: "reminder_sent", en: "24h Reminder Sent", ar: "تم إرسال التذكير", color: "border-t-[#F59E0B]" },
  { key: "completed", en: "Completed Visit", ar: "زيارة مكتملة", color: "border-t-[#16A34A]" },
  { key: "due_recall", en: "Due for Recall", ar: "مستحق للمتابعة", color: "border-t-[#EC4899]" },
];

export function FunnelClient({
  clinic,
  locale,
}: {
  clinic: ClinicPreset;
  locale: "en" | "ar";
}) {
  const isAr = locale === "ar";
  const [search, setSearch] = useState("");
  const { appointments, refresh } = useClinicDashboard(clinic.slug);

  const moveStage = async (appointmentId: string, nextStatus: AppointmentStatus) => {
    await fetch("/api/appointments", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clinicSlug: clinic.slug,
        appointmentId,
        status: nextStatus,
      }),
    });
    refresh();
  };

  const filtered = appointments.filter((a) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      a.patient?.full_name.toLowerCase().includes(q) ||
      a.patient?.phone_ksa.includes(q)
    );
  });

  return (
    <AdminShell
      clinic={clinic}
      locale={locale}
      searchQuery={search}
      onSearchChange={setSearch}
      onRefresh={refresh}
    >
      <div className="space-y-5">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0F172A]">
            {isAr ? "مسار الحجوزات (Kanban)" : "Patient Booking Funnel"}
          </h1>
          <p className="text-sm text-[#64748B]">
            {isAr
              ? "حرّك الحالات بين المراحل من الاستفسار الأول حتى المتابعة الدورية"
              : "Move patients across stages from initial AI/Web inquiry to 6-month recall"}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
          {STAGES.map((stage, idx) => {
            const items = filtered.filter((a) => a.status === stage.key);
            const nextStage = STAGES[idx + 1]?.key;
            return (
              <div
                key={stage.key}
                className={`flex flex-col rounded-lg border border-[#E2E8F0] border-t-4 ${stage.color} bg-[#F1F5F9]/70 p-3`}
              >
                <div className="mb-3 flex items-center justify-between px-1">
                  <h2 className="text-xs font-bold text-[#0F172A]">
                    {isAr ? stage.ar : stage.en}
                  </h2>
                  <span className="tabular-nums rounded-full bg-white px-2 py-0.5 text-[11px] font-bold text-[#475569] border border-[#E2E8F0]">
                    {items.length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {items.map((item) => {
                    const svc = clinic.services.find((s) => s.id === item.service_id) ?? clinic.services[0];
                    return (
                      <div
                        key={item.id}
                        className="rounded-md border border-[#E2E8F0] bg-white p-3 shadow-card"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs font-bold text-[#0F172A]">
                            {item.patient?.full_name ?? "Patient"}
                          </p>
                          <span className="inline-flex items-center gap-1 rounded bg-[#F1F5F9] px-1.5 py-0.5 text-[10px] font-semibold text-[#475569]">
                            {item.source === "ai_chatbot" ? (
                              <Bot className="h-3 w-3 text-[#0D9488]" />
                            ) : item.source === "walk_in" ? (
                              <UserPlus className="h-3 w-3 text-[#F59E0B]" />
                            ) : (
                              <Globe className="h-3 w-3 text-[#3B82F6]" />
                            )}
                          </span>
                        </div>
                        <p className="tabular-nums mt-1 text-[11px] text-[#64748B]" dir="ltr">
                          {formatKsaPhoneDisplay(item.patient?.phone_ksa ?? "")}
                        </p>
                        <p className="mt-1.5 text-[11px] font-medium text-[#00685F]">
                          {isAr ? svc.title.ar : svc.title.en}
                        </p>
                        <p className="tabular-nums mt-1 text-[11px] text-[#475569]">
                          {item.appointment_date} • {item.start_time}
                        </p>

                        {nextStage && (
                          <button
                            type="button"
                            onClick={() => moveStage(item.id, nextStage)}
                            className="mt-2.5 inline-flex w-full items-center justify-center gap-1 rounded bg-[#E6F4F0] py-1 text-[11px] font-semibold text-[#00685F] hover:bg-[#00685F] hover:text-white"
                          >
                            <span>{isAr ? "نقل للمرحلة التالية" : "Advance Stage"}</span>
                            {isAr ? <ArrowLeft className="h-3 w-3" /> : <ArrowRight className="h-3 w-3" />}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AdminShell>
  );
}
