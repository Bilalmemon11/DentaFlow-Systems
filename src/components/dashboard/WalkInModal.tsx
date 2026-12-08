"use client";

import { useState } from "react";
import { X } from "lucide-react";
import type { ClinicPreset } from "@/config/types";
import { normalizeKsaPhone } from "@/lib/utils";

interface WalkInModalProps {
  open: boolean;
  onClose: () => void;
  clinic: ClinicPreset;
  locale: "en" | "ar";
  onCreated: () => void;
}

export function WalkInModal({
  open,
  onClose,
  clinic,
  locale,
  onCreated,
}: WalkInModalProps) {
  const isAr = locale === "ar";
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceId, setServiceId] = useState(clinic.services[0].id);
  const [doctorId, setDoctorId] = useState(clinic.doctors[0].id);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [time, setTime] = useState("17:00");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const normalized = normalizeKsaPhone(phone);
    if (!normalized) {
      setError(isAr ? "رقم الجوال غير صحيح (+966 5X XXX XXXX)" : "Invalid +966 mobile number.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clinicSlug: clinic.slug,
          fullName,
          phoneKsa: normalized,
          preferredLang: locale,
          serviceId,
          doctorId,
          appointmentDate: date,
          startTime: time,
          source: "walk_in",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Failed to save booking");
        return;
      }
      setFullName("");
      setPhone("");
      onCreated();
    } catch {
      setError("Network error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-floating">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
          <h3 className="font-display text-base font-bold text-[#0F172A]">
            {isAr ? "إضافة حجز حضوري" : "New Walk-In Booking"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-[#64748B] hover:bg-[#F1F5F9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5 text-sm">
          <div>
            <label className="block text-xs font-semibold text-[#475569]">
              {isAr ? "اسم المريض" : "Patient Full Name"}
            </label>
            <input
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 w-full rounded-md border border-[#CBD5E1] px-3 py-2 focus:border-[#0D9488] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#475569]">
              {isAr ? "الجوال السعودي (+966)" : "Saudi Mobile (+966)"}
            </label>
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="501234567"
              dir="ltr"
              className="tabular-nums mt-1 w-full rounded-md border border-[#CBD5E1] px-3 py-2 focus:border-[#0D9488] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#475569]">
                {isAr ? "العلاج" : "Service"}
              </label>
              <select
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#CBD5E1] px-2.5 py-2 text-xs"
              >
                {clinic.services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {isAr ? s.title.ar : s.title.en}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569]">
                {isAr ? "الطبيب" : "Doctor"}
              </label>
              <select
                value={doctorId}
                onChange={(e) => setDoctorId(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#CBD5E1] px-2.5 py-2 text-xs"
              >
                {clinic.doctors.map((d) => (
                  <option key={d.id} value={d.id}>
                    {isAr ? d.name.ar : d.name.en}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#475569]">
                {isAr ? "التاريخ" : "Date"}
              </label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#CBD5E1] px-2.5 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569]">
                {isAr ? "الوقت" : "Time"}
              </label>
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#CBD5E1] px-2.5 py-2 text-xs"
              >
                {["16:00", "16:30", "17:00", "17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30"].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>
          </div>

          {error && (
            <p className="rounded-md bg-[#FEF2F2] px-3 py-2 text-xs text-[#BA1A1A]">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#475569]"
            >
              {isAr ? "إلغاء" : "Cancel"}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-md bg-[#00685F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D9488]"
            >
              {saving ? "..." : isAr ? "حفظ الموعد" : "Save Booking"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
