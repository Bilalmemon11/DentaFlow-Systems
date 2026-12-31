"use client";

import { useState } from "react";
import { BellRing, CheckCircle2, MessageCircle, Play } from "lucide-react";
import type { ClinicPreset } from "@/config/types";
import { formatKsaPhoneDisplay } from "@/lib/utils";
import {
  buildReminderMessage,
  buildSixMonthRecallMessage,
  buildWhatsAppLink,
} from "@/lib/notifications/whatsapp";
import { AdminShell } from "./AdminShell";
import { useClinicDashboard } from "./useClinicDashboard";

export function RecallsClient({
  clinic,
  locale,
}: {
  clinic: ClinicPreset;
  locale: "en" | "ar";
}) {
  const isAr = locale === "ar";
  const [tab, setTab] = useState<"reminders" | "six_month">("reminders");
  const [cronResult, setCronResult] = useState<string>("");
  const { patients, appointments, refresh } = useClinicDashboard(clinic.slug);

  const today = new Date().toISOString().split("T")[0];

  const upcomingReminders = appointments.filter(
    (a) => a.status === "booked" || a.status === "reminder_sent"
  );
  const overduePatients = patients.filter(
    (p) => p.next_recall_date && p.next_recall_date <= today
  );

  const runCronWorker = async () => {
    const res = await fetch("/api/cron/reminders");
    const data = await res.json();
    setCronResult(
      `Processed ${data.processed24h} (24h) & ${data.processed2h} (2h) reminders.`
    );
    refresh();
  };

  const markReminderSent = async (appointmentId: string) => {
    await fetch("/api/recalls", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clinicSlug: clinic.slug,
        appointmentId,
        type: "24h",
      }),
    });
    refresh();
  };

  return (
    <AdminShell clinic={clinic} locale={locale} onRefresh={refresh}>
      <div className="space-y-5">
        {/* Top Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#99F6E4] bg-[#F0FDFA] p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#00685F] text-white">
              <BellRing className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-lg font-bold text-[#0F172A]">
                {isAr ? "محرك التذكير والمتابعة الدورية" : "Automated Reminders & 6-Month Recall Engine"}
              </h1>
              <p className="text-xs text-[#134E4A]">
                {cronResult ||
                  (isAr
                    ? "تذكير تلقائي قبل ٢٤ ساعة وساعتين + متابعة الفحص كل ٦ أشهر"
                    : "Automated 24h/2h pre-visit reminders + overdue 6-month hygiene queue")}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={runCronWorker}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#00685F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D9488]"
          >
            <Play className="h-3.5 w-3.5" />
            {isAr ? "تشغيل فحص التذكيرات الآن" : "Run Reminder Cron Now"}
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-[#E2E8F0] pb-2">
          <button
            type="button"
            onClick={() => setTab("reminders")}
            className={`rounded-md px-4 py-2 text-xs font-semibold transition ${
              tab === "reminders"
                ? "bg-[#00685F] text-white"
                : "bg-white text-[#475569] border border-[#E2E8F0]"
            }`}
          >
            {isAr ? `تذكير المواعيد (${upcomingReminders.length})` : `24h / 2h Pre-Visit (${upcomingReminders.length})`}
          </button>
          <button
            type="button"
            onClick={() => setTab("six_month")}
            className={`rounded-md px-4 py-2 text-xs font-semibold transition ${
              tab === "six_month"
                ? "bg-[#00685F] text-white"
                : "bg-white text-[#475569] border border-[#E2E8F0]"
            }`}
          >
            {isAr ? `متابعة ٦ أشهر (${overduePatients.length})` : `6-Month Overdue Recalls (${overduePatients.length})`}
          </button>
        </div>

        {tab === "reminders" ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {upcomingReminders.map((a) => {
              const lang = a.patient?.preferred_lang ?? locale;
              const msg = buildReminderMessage({
                clinic,
                patientName: a.patient?.full_name ?? "Patient",
                date: a.appointment_date,
                time: a.start_time,
                type: "24h",
                lang,
              });
              return (
                <div
                  key={a.id}
                  className="rounded-lg border border-[#E2E8F0] bg-white p-4 shadow-card"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-[#0F172A]">{a.patient?.full_name}</p>
                      <p className="tabular-nums text-xs text-[#64748B]" dir="ltr">
                        {formatKsaPhoneDisplay(a.patient?.phone_ksa ?? "")} • {a.appointment_date} {a.start_time}
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        a.reminder_24h_sent
                          ? "bg-[#ECFDF5] text-[#047857]"
                          : "bg-[#FEF3C7] text-[#B45309]"
                      }`}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      {a.reminder_24h_sent ? "24h Sent" : "Pending"}
                    </span>
                  </div>

                  <p className="mt-3 rounded bg-[#F8FAFC] p-2.5 text-xs text-[#475569]">
                    {msg}
                  </p>

                  <div className="mt-3 flex gap-2">
                    <a
                      href={buildWhatsAppLink(a.patient?.phone_ksa ?? clinic.whatsapp, msg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => markReminderSent(a.id)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-[#16A34A] py-2 text-xs font-semibold text-white hover:opacity-90"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      {isAr ? "إرسال تذكير واتساب" : "Send WhatsApp Reminder"}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {overduePatients.map((p) => {
              const msg = buildSixMonthRecallMessage({
                clinic,
                patientName: p.full_name,
                lastVisitDate: p.last_visit_date,
                lang: p.preferred_lang,
              });
              return (
                <div
                  key={p.id}
                  className="rounded-lg border border-[#E2E8F0] bg-white p-4 shadow-card"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-[#0F172A]">{p.full_name}</p>
                      <p className="tabular-nums text-xs text-[#64748B]" dir="ltr">
                        {formatKsaPhoneDisplay(p.phone_ksa)}
                      </p>
                    </div>
                    <span className="tabular-nums rounded-full bg-[#FEF2F2] px-2.5 py-0.5 text-[11px] font-semibold text-[#BA1A1A]">
                      Due: {p.next_recall_date}
                    </span>
                  </div>

                  <p className="mt-3 rounded bg-[#F8FAFC] p-2.5 text-xs text-[#475569]">
                    {msg}
                  </p>

                  <a
                    href={buildWhatsAppLink(p.phone_ksa, msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#16A34A] py-2 text-xs font-semibold text-white hover:opacity-90"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    {isAr ? "إرسال دعوة متابعة ٦ أشهر" : "Launch 6-Month Recall WhatsApp"}
                  </a>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AdminShell>
  );
}
