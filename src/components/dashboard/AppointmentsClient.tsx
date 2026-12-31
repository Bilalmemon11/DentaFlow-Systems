"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import type { ClinicPreset } from "@/config/types";
import type { AppointmentStatus } from "@/lib/supabase/types";
import { formatKsaPhoneDisplay } from "@/lib/utils";
import { buildBookingConfirmationMessage, buildWhatsAppLink } from "@/lib/notifications/whatsapp";
import { AdminShell } from "./AdminShell";
import { useClinicDashboard } from "./useClinicDashboard";

export function AppointmentsClient({
  clinic,
  locale,
}: {
  clinic: ClinicPreset;
  locale: "en" | "ar";
}) {
  const isAr = locale === "ar";
  const [search, setSearch] = useState("");
  const [doctorFilter, setDoctorFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const { appointments, refresh } = useClinicDashboard(clinic.slug);

  const updateStatus = async (appointmentId: string, status: AppointmentStatus) => {
    await fetch("/api/appointments", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clinicSlug: clinic.slug, appointmentId, status }),
    });
    refresh();
  };

  const filtered = appointments.filter((a) => {
    if (doctorFilter !== "all" && a.doctor_id !== doctorFilter) return false;
    if (statusFilter !== "all" && a.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        a.patient?.full_name.toLowerCase().includes(q) ||
        a.patient?.phone_ksa.includes(q) ||
        a.booking_ref.toLowerCase().includes(q)
      );
    }
    return true;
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
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#0F172A]">
              {isAr ? "جدول الأطباء والمواعيد" : "Appointments & Doctor Schedule"}
            </h1>
            <p className="text-sm text-[#64748B]">
              {isAr ? "تصفية حسب الطبيب والحالة مع تأكيد واتساب مباشر" : "Filter by doctor & status with 1-click WhatsApp confirmation"}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <select
              value={doctorFilter}
              onChange={(e) => setDoctorFilter(e.target.value)}
              className="rounded-md border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold"
            >
              <option value="all">{isAr ? "جميع الأطباء" : "All Doctors"}</option>
              {clinic.doctors.map((d) => (
                <option key={d.id} value={d.id}>
                  {isAr ? d.name.ar : d.name.en}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-md border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-semibold"
            >
              <option value="all">{isAr ? "كل الحالات" : "All Statuses"}</option>
              <option value="booked">Booked</option>
              <option value="reminder_sent">Reminder Sent</option>
              <option value="completed">Completed</option>
              <option value="due_recall">Due Recall</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-white shadow-card">
          <div className="overflow-x-auto">
            <table className="w-full text-start text-sm">
              <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs text-[#64748B]">
                <tr>
                  <th className="px-4 py-3 text-start font-semibold">Ref</th>
                  <th className="px-4 py-3 text-start font-semibold">{isAr ? "المريض" : "Patient"}</th>
                  <th className="px-4 py-3 text-start font-semibold">{isAr ? "الطبيب" : "Doctor"}</th>
                  <th className="px-4 py-3 text-start font-semibold">{isAr ? "العلاج" : "Treatment"}</th>
                  <th className="px-4 py-3 text-start font-semibold">{isAr ? "التاريخ والوقت" : "Date & Time"}</th>
                  <th className="px-4 py-3 text-start font-semibold">{isAr ? "الحالة" : "Status"}</th>
                  <th className="px-4 py-3 text-end font-semibold">WhatsApp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {filtered.map((a) => {
                  const doc = clinic.doctors.find((d) => d.id === a.doctor_id) ?? clinic.doctors[0];
                  const svc = clinic.services.find((s) => s.id === a.service_id) ?? clinic.services[0];
                  const waMsg = buildBookingConfirmationMessage({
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
                      <td className="tabular-nums px-4 py-3 text-xs font-bold text-[#00685F]">
                        {a.booking_ref}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#0F172A]">{a.patient?.full_name}</p>
                        <p className="tabular-nums text-xs text-[#64748B]" dir="ltr">
                          {formatKsaPhoneDisplay(a.patient?.phone_ksa ?? "")}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-xs text-[#475569]">
                        {isAr ? doc.name.ar : doc.name.en}
                      </td>
                      <td className="px-4 py-3 text-xs font-medium text-[#0F172A]">
                        {isAr ? svc.title.ar : svc.title.en}
                      </td>
                      <td className="tabular-nums px-4 py-3 text-xs text-[#0F172A]">
                        {a.appointment_date} • {a.start_time}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={a.status}
                          onChange={(e) => updateStatus(a.id, e.target.value as AppointmentStatus)}
                          className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1 text-xs font-semibold text-[#0F172A]"
                        >
                          <option value="new_lead">new_lead</option>
                          <option value="booked">booked</option>
                          <option value="reminder_sent">reminder_sent</option>
                          <option value="completed">completed</option>
                          <option value="due_recall">due_recall</option>
                          <option value="cancelled">cancelled</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 text-end">
                        <a
                          href={buildWhatsAppLink(a.patient?.phone_ksa ?? clinic.whatsapp, waMsg)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md bg-[#16A34A]/10 px-2.5 py-1 text-xs font-semibold text-[#16A34A] hover:bg-[#16A34A] hover:text-white"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Confirm</span>
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
