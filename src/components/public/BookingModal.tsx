"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import {
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  MessageCircle,
  Stethoscope,
  UserCheck,
  X,
} from "lucide-react";
import type { ClinicPreset } from "@/config/types";
import type { TimeSlotItem } from "@/lib/supabase/types";
import { formatSar, getNext7Days, normalizeKsaPhone } from "@/lib/utils";

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
  clinic: ClinicPreset;
  locale: "en" | "ar";
  initialServiceId?: string;
  initialDoctorId?: string;
  initialTime?: string;
}

export function BookingModal({
  open,
  onClose,
  clinic,
  locale,
  initialServiceId,
  initialDoctorId,
  initialTime,
}: BookingModalProps) {
  const t = useTranslations("booking");
  const isAr = locale === "ar";
  const days = getNext7Days();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [serviceId, setServiceId] = useState<string>(
    initialServiceId || clinic.services[0].id
  );
  const [doctorId, setDoctorId] = useState<string>(
    initialDoctorId || "first-available"
  );
  const [selectedDate, setSelectedDate] = useState<string>(days[0].date);
  const [selectedTime, setSelectedTime] = useState<string>(initialTime || "");
  const [slots, setSlots] = useState<TimeSlotItem[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [fullName, setFullName] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [preferredLang, setPreferredLang] = useState<"en" | "ar">(locale);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [confirmedRef, setConfirmedRef] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  useEffect(() => {
    if (open) {
      if (initialServiceId) setServiceId(initialServiceId);
      if (initialDoctorId) setDoctorId(initialDoctorId);
      if (initialTime) {
        setSelectedTime(initialTime);
        setStep(3);
      } else if (initialServiceId || initialDoctorId) {
        setStep(3);
      } else {
        setStep(1);
      }
      setErrorMsg("");
      setConfirmedRef("");
    }
  }, [open, initialServiceId, initialDoctorId, initialTime]);

  useEffect(() => {
    if (!open) return;
    let active = true;
    setLoadingSlots(true);
    fetch(
      `/api/appointments?clinicSlug=${clinic.slug}&date=${selectedDate}&doctorId=${doctorId}`
    )
      .then((r) => r.json())
      .then((data) => {
        if (!active) return;
        const list: TimeSlotItem[] = data.slots ?? [];
        setSlots(list);
        if (!selectedTime || !list.some((s) => s.time === selectedTime && s.available)) {
          const firstOpen = list.find((s) => s.available);
          setSelectedTime(firstOpen ? firstOpen.time : "");
        }
      })
      .catch(() => {
        if (active) setSlots([]);
      })
      .finally(() => {
        if (active) setLoadingSlots(false);
      });
    return () => {
      active = false;
    };
  }, [open, clinic.slug, selectedDate, doctorId]);

  if (!open) return null;

  const selectedService =
    clinic.services.find((s) => s.id === serviceId) ?? clinic.services[0];
  const selectedDoctor = clinic.doctors.find((d) => d.id === doctorId);

  const handleConfirm = async () => {
    setErrorMsg("");
    if (fullName.trim().length < 2) {
      setErrorMsg(t("nameError"));
      return;
    }
    const normalized = normalizeKsaPhone(phoneInput);
    if (!normalized) {
      setErrorMsg(t("phoneError"));
      return;
    }
    if (!selectedTime) {
      setErrorMsg(t("noSlots"));
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clinicSlug: clinic.slug,
          fullName: fullName.trim(),
          phoneKsa: normalized,
          preferredLang,
          serviceId: selectedService.id,
          doctorId: doctorId === "first-available" ? null : doctorId,
          appointmentDate: selectedDate,
          startTime: selectedTime,
          source: "web_modal",
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Unable to confirm booking.");
        return;
      }
      setConfirmedRef(data.bookingRef);
      setWhatsappUrl(data.whatsappUrl || "");
      setStep(5);
    } catch {
      setErrorMsg("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const stepLabels = [t("step1"), t("step2"), t("step3"), t("step4")];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-sm">
      <div className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-[#E2E8F0] bg-white shadow-floating">
        {/* Top Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E2E8F0] bg-white px-6 py-4">
          <div>
            <h3 className="font-display text-lg font-bold text-[#0F172A]">
              {t("title")}
            </h3>
            <p className="text-xs text-[#64748B]">{t("subtitle")}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("close")}
            className="flex h-9 w-9 items-center justify-center rounded-md border border-[#E2E8F0] text-[#475569] transition hover:bg-[#F1F5F9]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Step Progress Bar */}
        {step < 5 && (
          <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 sm:px-6">
            <div className="flex items-center justify-between gap-2 sm:grid sm:grid-cols-4">
              {stepLabels.map((label, idx) => {
                const num = (idx + 1) as 1 | 2 | 3 | 4;
                const isCompleted = step > num;
                const isActive = step === num;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => num <= step && setStep(num)}
                    className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 text-xs font-semibold transition sm:justify-start sm:px-2.5 ${
                      isActive
                        ? "flex-1 bg-[#E6F4F0] text-[#00685F] sm:flex-none"
                        : isCompleted
                        ? "text-[#0D9488]"
                        : "text-[#94A3B8]"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                        isActive
                          ? "bg-[#00685F] text-white"
                          : isCompleted
                          ? "bg-[#0D9488] text-white"
                          : "bg-[#E2E8F0] text-[#64748B]"
                      }`}
                    >
                      {isCompleted ? <Check className="h-3 w-3" /> : num}
                    </span>
                    <span className={`${isActive ? "whitespace-nowrap" : "hidden sm:inline sm:truncate"}`}>
                      {label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Body */}
        <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12">
          {/* Main Left Column (8/12) */}
          <div className="lg:col-span-8">
            {step === 1 && (
              <div>
                <h4 className="font-display text-base font-bold text-[#0F172A]">
                  {t("selectService")}
                </h4>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {clinic.services.map((s) => {
                    const active = s.id === serviceId;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setServiceId(s.id);
                          setStep(2);
                        }}
                        className={`rounded-lg border p-4 text-start transition ${
                          active
                            ? "border-[#00685F] bg-[#E6F4F0]/60 ring-1 ring-[#00685F]"
                            : "border-[#E2E8F0] bg-white hover:border-[#0D9488]"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-[#0F172A]">
                            {isAr ? s.title.ar : s.title.en}
                          </span>
                          <span className="tabular-nums text-xs font-bold text-[#00685F]">
                            {formatSar(s.priceFromSar, locale)}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#64748B]">
                          {s.durationMins} mins
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h4 className="font-display text-base font-bold text-[#0F172A]">
                  {t("selectDoctor")}
                </h4>
                <div className="mt-4 space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      setDoctorId("first-available");
                      setStep(3);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg border p-4 text-start transition ${
                      doctorId === "first-available"
                        ? "border-[#00685F] bg-[#E6F4F0]/60 ring-1 ring-[#00685F]"
                        : "border-[#E2E8F0] bg-white hover:border-[#0D9488]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E6F4F0] text-[#00685F]">
                        <UserCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-[#0F172A]">
                          {t("firstAvailable")}
                        </p>
                        <p className="text-xs text-[#64748B]">
                          {t("firstAvailableDesc")}
                        </p>
                      </div>
                    </div>
                  </button>

                  {clinic.doctors.map((d) => {
                    const active = d.id === doctorId;
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => {
                          setDoctorId(d.id);
                          setStep(3);
                        }}
                        className={`flex w-full items-center gap-3 rounded-lg border p-4 text-start transition ${
                          active
                            ? "border-[#00685F] bg-[#E6F4F0]/60 ring-1 ring-[#00685F]"
                            : "border-[#E2E8F0] bg-white hover:border-[#0D9488]"
                        }`}
                      >
                        <img
                          src={d.avatarUrl}
                          alt={isAr ? d.name.ar : d.name.en}
                          className="h-11 w-11 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-semibold text-[#0F172A]">
                            {isAr ? d.name.ar : d.name.en}
                          </p>
                          <p className="text-xs text-[#0D9488]">
                            {isAr ? d.specialty.ar : d.specialty.en}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h4 className="font-display text-base font-bold text-[#0F172A]">
                  {t("selectDateTime")}
                </h4>

                {/* 7-Day Horizontal Strip */}
                <div className="mt-4 grid grid-cols-7 gap-2">
                  {days.map((d) => {
                    const active = d.date === selectedDate;
                    return (
                      <button
                        key={d.date}
                        type="button"
                        onClick={() => setSelectedDate(d.date)}
                        className={`flex flex-col items-center rounded-md border py-2.5 text-center transition ${
                          active
                            ? "border-[#00685F] bg-[#00685F] text-white"
                            : "border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#0D9488]"
                        }`}
                      >
                        <span className="text-[11px] font-medium opacity-80">
                          {isAr ? d.dayNameAr : d.dayNameEn}
                        </span>
                        <span className="tabular-nums text-sm font-bold">
                          {d.dayNum}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Live Available Slot Pills */}
                <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                  {t("availableSlots")}
                </p>
                {loadingSlots ? (
                  <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="h-10 animate-pulse rounded-md bg-[#F1F5F9]"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                    {slots.map((slot) => {
                      const active = selectedTime === slot.time;
                      return (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={!slot.available}
                          onClick={() => setSelectedTime(slot.time)}
                          className={`tabular-nums rounded-md border py-2.5 text-xs font-semibold transition ${
                            !slot.available
                              ? "cursor-not-allowed border-[#E2E8F0] bg-[#F1F5F9] text-[#94A3B8] line-through"
                              : active
                              ? "border-[#00685F] bg-[#00685F] text-white shadow-sm"
                              : "border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#0D9488]"
                          }`}
                        >
                          {slot.label}
                        </button>
                      );
                    })}
                  </div>
                )}

                <div className="mt-6 flex justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-1 rounded-md border border-[#CBD5E1] px-4 py-2 text-sm font-semibold text-[#475569] hover:bg-[#F1F5F9]"
                  >
                    {isAr ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                    {t("back")}
                  </button>
                  <button
                    type="button"
                    disabled={!selectedTime}
                    onClick={() => setStep(4)}
                    className="inline-flex items-center gap-1 rounded-md bg-[#00685F] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0D9488] disabled:opacity-50"
                  >
                    {t("next")}
                    {isAr ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <h4 className="font-display text-base font-bold text-[#0F172A]">
                  {t("patientDetails")}
                </h4>
                <div className="mt-4 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#475569]">
                      {t("fullName")}
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t("fullNamePlaceholder")}
                      className="mt-1.5 w-full rounded-md border border-[#CBD5E1] px-3.5 py-2.5 text-sm text-[#0F172A] focus:border-[#0D9488] focus:outline-none focus:ring-1 focus:ring-[#0D9488]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#475569]">
                      {t("phoneKsa")}
                    </label>
                    <div className="mt-1.5 flex overflow-hidden rounded-md border border-[#CBD5E1] focus-within:border-[#0D9488] focus-within:ring-1 focus-within:ring-[#0D9488]" dir="ltr">
                      <span className="inline-flex items-center bg-[#F1F5F9] px-3 text-sm font-semibold text-[#475569] border-r border-[#CBD5E1]">
                        +966
                      </span>
                      <input
                        type="tel"
                        value={phoneInput}
                        onChange={(e) => setPhoneInput(e.target.value)}
                        placeholder={t("phonePlaceholder")}
                        className="tabular-nums w-full px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#475569]">
                      {t("preferredLang")}
                    </label>
                    <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                      {(["ar", "en"] as const).map((lang) => (
                        <button
                          key={lang}
                          type="button"
                          onClick={() => setPreferredLang(lang)}
                          className={`rounded-md border py-2 text-xs font-semibold transition ${
                            preferredLang === lang
                              ? "border-[#00685F] bg-[#E6F4F0] text-[#00685F]"
                              : "border-[#E2E8F0] bg-white text-[#475569]"
                          }`}
                        >
                          {lang === "ar" ? "العربية (Arabic)" : "English"}
                        </button>
                      ))}
                    </div>
                  </div>

                  {errorMsg && (
                    <p className="rounded-md bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#BA1A1A]">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-1 rounded-md border border-[#CBD5E1] px-4 py-2 text-sm font-semibold text-[#475569] hover:bg-[#F1F5F9]"
                    >
                      {t("back")}
                    </button>
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={handleConfirm}
                      className="inline-flex items-center gap-2 rounded-md bg-[#00685F] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0D9488] disabled:opacity-60"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      {submitting ? t("confirming") : t("confirmBooking")}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E6F4F0] text-[#00685F]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h4 className="mt-4 font-display text-xl font-bold text-[#0F172A]">
                  {t("confirmedTitle")}
                </h4>
                <p className="mt-1 text-sm text-[#475569]">{t("confirmedSubtitle")}</p>

                <div className="mx-auto mt-5 max-w-sm rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                  <p className="text-xs font-semibold uppercase text-[#64748B]">
                    {t("bookingRef")}
                  </p>
                  <p className="tabular-nums mt-1 font-display text-2xl font-bold text-[#00685F]">
                    {confirmedRef}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  {whatsappUrl && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {t("sendWhatsapp")}
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-md border border-[#CBD5E1] px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-[#F1F5F9]"
                  >
                    {t("close")}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Booking Summary Sidebar (4/12) */}
          <div className="lg:col-span-4">
            <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5">
              <h5 className="font-display text-sm font-bold text-[#0F172A]">
                {t("summary")}
              </h5>
              <dl className="mt-4 space-y-3 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-[#64748B]">{t("clinicLabel")}</dt>
                  <dd className="font-semibold text-[#0F172A] text-end">
                    {isAr ? clinic.shortName.ar : clinic.shortName.en}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#64748B]">{t("serviceLabel")}</dt>
                  <dd className="font-semibold text-[#0F172A] text-end">
                    {isAr ? selectedService.title.ar : selectedService.title.en}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#64748B]">{t("doctorLabel")}</dt>
                  <dd className="font-semibold text-[#0F172A] text-end">
                    {selectedDoctor
                      ? isAr
                        ? selectedDoctor.name.ar
                        : selectedDoctor.name.en
                      : t("firstAvailable")}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#64748B]">{t("dateLabel")}</dt>
                  <dd className="tabular-nums font-semibold text-[#0F172A]">
                    {selectedDate}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#64748B]">{t("timeLabel")}</dt>
                  <dd className="tabular-nums font-semibold text-[#00685F]">
                    {selectedTime || "—"}
                  </dd>
                </div>
                <div className="border-t border-[#E2E8F0] pt-3 flex justify-between gap-2">
                  <dt className="font-semibold text-[#475569]">{t("priceLabel")}</dt>
                  <dd className="tabular-nums font-display text-sm font-bold text-[#00685F]">
                    {formatSar(selectedService.priceFromSar, locale)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
