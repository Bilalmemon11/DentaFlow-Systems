"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Calendar, Bot, AlertTriangle, BellRing, TrendingUp, MessageCircle } from "lucide-react";
import type { ClinicPreset } from "@/config/types";
import { formatSar, formatKsaPhoneDisplay } from "@/lib/utils";
import { buildBookingConfirmationMessage, buildWhatsAppLink } from "@/lib/notifications/whatsapp";
import { AdminShell } from "./AdminShell";
import { useClinicDashboard } from "./useClinicDashboard";

export function OverviewClient({
  clinic,
  locale,
}: {
  clinic: ClinicPreset;
  locale: "en" | "ar";
}) {
  const t = useTranslations("admin");
  const isAr = locale === "ar";
  const [search, setSearch] = useState("");
  const { patients, appointments, chatLeads, loading, refresh } =
    useClinicDashboard(clinic.slug);

  const today = new Date().toISOString().split("T")[0];
  const todayAppts = appointments.filter((a) => a.appointment_date === today);
  const aiBooked = appointments.filter((a) => a.source === "ai_chatbot").length;
  const overdueRecalls = patients.filter(
    (p) => p.next_recall_date && p.next_recall_date <= today
  ).length;

  const pipelineSar = appointments
    .filter((a) => a.status !== "cancelled")
    .reduce((sum, a) => {
      const svc = clinic.services.find((s) => s.id === a.service_id);
      return sum + (svc?.priceFromSar ?? 500);
    }, 0);

  const filtered = appointments.filter((a) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      a.patient?.full_name.toLowerCase().includes(q) ||
      a.patient?.phone_ksa.includes(q) ||
      a.booking_ref.toLowerCase().includes(q)
    );
  });

  const kpis = [
    {
      label: t("kpis.todayAppointments"),
      value: String(todayAppts.length),
      icon: Calendar,
      tone: "bg-[#E6F4F0] text-[#00685F]",
    },
    {
      label: t("kpis.aiConversions"),
      value: String(aiBooked),
      icon: Bot,
      tone: "bg-[#EFF6FF] text-[#1D4ED8]",
    },
    {
      label: t("kpis.noShowRate"),
      value: "4.2%",
      icon: AlertTriangle,
      tone: "bg-[#FEF3C7] text-[#B45309]",
    },
    {
      label: t("kpis.pendingRecalls"),
      value: String(overdueRecalls),
      icon: BellRing,
      tone: "bg-[#FCE7F3] text-[#BE185D]",
    },
    {
      label: t("kpis.pipelineRevenue"),
      value: formatSar(pipelineSar, locale),
      icon: TrendingUp,
      tone: "bg-[#ECFDF5] text-[#047857]",
    },
  ];

  return (
    <AdminShell
      clinic={clinic}
      locale={locale}
      searchQuery={search}
      onSearchChange={setSearch}
      onRefresh={refresh}
    >
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0F172A]">
            {isAr ? `لوحة تحكم ${clinic.name.ar}` : `${clinic.name.en} — Overview`}
          </h1>
          <p className="text-sm text-[#64748B]">
            {isAr ? clinic.district.ar : clinic.district.en}
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {kpis.map((k) => {
            const Icon = k.icon;
            return (
              <div
                key={k.label}
                className="rounded-lg border border-[#E2E8F0] bg-white p-5 shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#64748B]">
                    {k.label}
                  </span>
                  <div className={`flex h-8 w-8 items-center justify-center rounded-md ${k.tone}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <p className="tabular-nums mt-3 font-display text-2xl font-bold text-[#0F172A]">
                  {loading ? "—" : k.value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Upcoming & Recent Appointments */}
          <div className="lg:col-span-2 rounded-lg border border-[#E2E8F0] bg-white p-5 shadow-card">
            <h2 className="font-display text-base font-bold text-[#0F172A]">
              {isAr ? "أحدث المواعيد والحجوزات" : "Recent & Upcoming Appointments"}
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-[580px] w-full text-start text-sm">
                <thead className="border-b border-[#E2E8F0] text-xs text-[#64748B]">
                  <tr>
                    <th className="pb-2.5 pe-3 text-start font-semibold whitespace-nowrap">{isAr ? "المريض" : "Patient"}</th>
                    <th className="pb-2.5 pe-3 text-start font-semibold whitespace-nowrap">{isAr ? "الخدمة" : "Treatment"}</th>
                    <th className="pb-2.5 pe-3 text-start font-semibold whitespace-nowrap">{isAr ? "التاريخ" : "Date & Time"}</th>
                    <th className="pb-2.5 pe-3 text-start font-semibold whitespace-nowrap">{isAr ? "الحالة" : "Status"}</th>
                    <th className="pb-2.5 text-end font-semibold whitespace-nowrap">WhatsApp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {filtered.slice(0, 7).map((a) => {
                    const svc = clinic.services.find((s) => s.id === a.service_id) ?? clinic.services[0];
                    const doc = clinic.doctors.find((d) => d.id === a.doctor_id) ?? clinic.doctors[0];
                    const msg = buildBookingConfirmationMessage({
                      clinic,
                      patientName: a.patient?.full_name ?? "Patient",
                      serviceTitle: isAr ? svc.title.ar : svc.title.en,
                      doctorName: isAr ? doc.name.ar : doc.name.en,
                      date: a.appointment_date,
                      time: a.start_time,
                      bookingRef: a.booking_ref,
                      lang: a.patient?.preferred_lang ?? locale,
                    });
                    return (
                      <tr key={a.id} className="hover:bg-[#F8FAFC]">
                        <td className="py-3">
                          <p className="font-semibold text-[#0F172A]">
                            {a.patient?.full_name ?? "—"}
                          </p>
                          <p className="tabular-nums text-xs text-[#64748B]" dir="ltr">
                            {formatKsaPhoneDisplay(a.patient?.phone_ksa ?? "")}
                          </p>
                        </td>
                        <td className="py-3 text-xs font-medium text-[#475569]">
                          {isAr ? svc.title.ar : svc.title.en}
                        </td>
                        <td className="tabular-nums py-3 text-xs text-[#0F172A]">
                          {a.appointment_date} • {a.start_time}
                        </td>
                        <td className="py-3">
                          <span className="inline-flex rounded-full bg-[#E6F4F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#00685F]">
                            {a.status}
                          </span>
                        </td>
                        <td className="py-3 text-end">
                          <a
                            href={buildWhatsAppLink(a.patient?.phone_ksa ?? clinic.whatsapp, msg)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-md border border-[#E2E8F0] px-2.5 py-1 text-xs font-semibold text-[#16A34A] hover:bg-[#F0FDF4]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>WA</span>
                          </a>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* AI Chat Leads Feed */}
          <div className="rounded-lg border border-[#E2E8F0] bg-white p-5 shadow-card">
            <h2 className="font-display text-base font-bold text-[#0F172A]">
              {isAr ? "استفسارات المساعد الذكي" : "AI Chatbot Lead Triage"}
            </h2>
            <div className="mt-4 space-y-3">
              {chatLeads.slice(0, 5).map((lead) => (
                <div
                  key={lead.id}
                  className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] p-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0F172A]">
                      {lead.visitor_name || (isAr ? "زائر الموقع" : "Website Visitor")}
                    </span>
                    <span className="rounded-full bg-[#E6F4F0] px-2 py-0.5 text-[10px] font-bold uppercase text-[#00685F]">
                      {lead.detected_lang}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#475569]">{lead.inquiry_summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
