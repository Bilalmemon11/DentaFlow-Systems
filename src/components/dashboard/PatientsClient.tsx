"use client";

import { useEffect, useState } from "react";
import { MessageCircle, Save, UserCheck } from "lucide-react";
import type { ClinicPreset } from "@/config/types";
import type { PatientRecord } from "@/lib/supabase/types";
import { formatKsaPhoneDisplay } from "@/lib/utils";
import { buildSixMonthRecallMessage, buildWhatsAppLink } from "@/lib/notifications/whatsapp";
import { AdminShell } from "./AdminShell";
import { useClinicDashboard } from "./useClinicDashboard";

export function PatientsClient({
  clinic,
  locale,
}: {
  clinic: ClinicPreset;
  locale: "en" | "ar";
}) {
  const isAr = locale === "ar";
  const [search, setSearch] = useState("");
  const { patients, appointments, refresh } = useClinicDashboard(clinic.slug);
  const [selectedId, setSelectedId] = useState<string>("");
  const [notesDraft, setNotesDraft] = useState("");
  const [savingNotes, setSavingNotes] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  const filtered = patients.filter((p) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return p.full_name.toLowerCase().includes(q) || p.phone_ksa.includes(q);
  });

  const selectedPatient: PatientRecord | undefined =
    filtered.find((p) => p.id === selectedId) ?? filtered[0];

  useEffect(() => {
    if (selectedPatient) {
      setNotesDraft(selectedPatient.notes ?? "");
      setSavedToast(false);
    }
  }, [selectedPatient?.id]);

  const handleSaveNotes = async () => {
    if (!selectedPatient) return;
    setSavingNotes(true);
    try {
      const res = await fetch("/api/patients", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clinicSlug: clinic.slug,
          patientId: selectedPatient.id,
          notes: notesDraft,
        }),
      });
      if (res.ok) {
        setSavedToast(true);
        refresh();
      }
    } finally {
      setSavingNotes(false);
    }
  };

  const patientVisits = selectedPatient
    ? appointments.filter((a) => a.patient_id === selectedPatient.id)
    : [];

  const recallPreview = selectedPatient
    ? buildSixMonthRecallMessage({
        clinic,
        patientName: selectedPatient.full_name,
        lastVisitDate: selectedPatient.last_visit_date,
        lang: selectedPatient.preferred_lang,
      })
    : "";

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
            {isAr ? "سجل المرضى (CRM)" : "Patient CRM Directory"}
          </h1>
          <p className="text-sm text-[#64748B]">
            {isAr
              ? "ملفات المرضى، الملاحظات السريرية، وتاريخ المتابعة الدورية"
              : "Searchable Saudi patient profiles, clinical notes, and 6-month recall dates"}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 65% Table (8/12) */}
          <div className="lg:col-span-8 overflow-hidden rounded-lg border border-[#E2E8F0] bg-white shadow-card">
            <div className="overflow-x-auto">
              <table className="w-full text-start text-sm">
                <thead className="border-b border-[#E2E8F0] bg-[#F8FAFC] text-xs text-[#64748B]">
                  <tr>
                    <th className="px-4 py-3 text-start font-semibold">{isAr ? "المريض" : "Patient"}</th>
                    <th className="px-4 py-3 text-start font-semibold">{isAr ? "الجوال" : "Mobile"}</th>
                    <th className="px-4 py-3 text-start font-semibold">{isAr ? "اللغة" : "Lang"}</th>
                    <th className="px-4 py-3 text-start font-semibold">{isAr ? "موعد المتابعة" : "Next Recall"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F1F5F9]">
                  {filtered.map((p) => {
                    const active = selectedPatient?.id === p.id;
                    const overdue =
                      p.next_recall_date &&
                      p.next_recall_date <= new Date().toISOString().split("T")[0];
                    return (
                      <tr
                        key={p.id}
                        onClick={() => setSelectedId(p.id)}
                        className={`cursor-pointer transition ${
                          active ? "bg-[#E6F4F0]/60" : "hover:bg-[#F8FAFC]"
                        }`}
                      >
                        <td className="px-4 py-3 font-semibold text-[#0F172A]">
                          {p.full_name}
                        </td>
                        <td className="tabular-nums px-4 py-3 text-xs text-[#475569]" dir="ltr">
                          {formatKsaPhoneDisplay(p.phone_ksa)}
                        </td>
                        <td className="px-4 py-3">
                          <span className="rounded-full bg-[#F1F5F9] px-2 py-0.5 text-[11px] font-bold uppercase text-[#475569]">
                            {p.preferred_lang}
                          </span>
                        </td>
                        <td className="tabular-nums px-4 py-3 text-xs">
                          <span
                            className={`rounded-full px-2.5 py-0.5 font-semibold ${
                              overdue
                                ? "bg-[#FEF2F2] text-[#BA1A1A]"
                                : "bg-[#E6F4F0] text-[#00685F]"
                            }`}
                          >
                            {p.next_recall_date ?? "—"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right 35% Profile Drawer (4/12) */}
          <div className="lg:col-span-4">
            {selectedPatient ? (
              <div className="rounded-lg border border-[#E2E8F0] bg-white p-5 shadow-card space-y-5">
                <div className="flex items-center gap-3 border-b border-[#E2E8F0] pb-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E6F4F0] text-[#00685F]">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-base font-bold text-[#0F172A]">
                      {selectedPatient.full_name}
                    </h2>
                    <p className="tabular-nums text-xs text-[#64748B]" dir="ltr">
                      {formatKsaPhoneDisplay(selectedPatient.phone_ksa)}
                    </p>
                  </div>
                </div>

                {/* Editable Clinical Notes */}
                <div>
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold uppercase tracking-wide text-[#475569]">
                      {isAr ? "الملاحظات السريرية" : "Clinical Notes"}
                    </label>
                    {savedToast && (
                      <span className="text-[11px] font-semibold text-[#16A34A]">
                        {isAr ? "تم الحفظ ✓" : "Saved ✓"}
                      </span>
                    )}
                  </div>
                  <textarea
                    rows={3}
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#CBD5E1] bg-[#F8FAFC] p-2.5 text-xs text-[#0F172A] focus:border-[#0D9488] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={savingNotes}
                    onClick={handleSaveNotes}
                    className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-[#00685F] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0D9488]"
                  >
                    <Save className="h-3.5 w-3.5" />
                    {savingNotes ? "..." : isAr ? "حفظ الملاحظات" : "Save Notes"}
                  </button>
                </div>

                {/* Visit History */}
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wide text-[#475569]">
                    {isAr ? "سجل الزيارات" : "Visit History"} ({patientVisits.length})
                  </h3>
                  <div className="mt-2 space-y-2">
                    {patientVisits.map((v) => {
                      const svc = clinic.services.find((s) => s.id === v.service_id) ?? clinic.services[0];
                      return (
                        <div
                          key={v.id}
                          className="flex items-center justify-between rounded border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs"
                        >
                          <span className="font-medium text-[#0F172A]">
                            {isAr ? svc.title.ar : svc.title.en}
                          </span>
                          <span className="tabular-nums text-[#64748B]">{v.appointment_date}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Bilingual WhatsApp Recall Message Preview */}
                <div className="rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] p-3.5">
                  <p className="text-xs font-bold text-[#166534]">
                    {isAr ? "معاينة رسالة المتابعة (واتساب)" : "WhatsApp Recall Preview"}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#14532D]">
                    {recallPreview}
                  </p>
                  <a
                    href={buildWhatsAppLink(selectedPatient.phone_ksa, recallPreview)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#16A34A] py-2 text-xs font-semibold text-white hover:opacity-90"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    {isAr ? "إرسال عبر واتساب" : "Send Recall via WhatsApp"}
                  </a>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
