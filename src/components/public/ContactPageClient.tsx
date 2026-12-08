"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import type { ClinicPreset } from "@/config/types";
import { buildWhatsAppLink } from "@/lib/notifications/whatsapp";
import { PublicPageShell } from "./PublicPageShell";

export function ContactPageClient({
  clinic,
  locale,
}: {
  clinic: ClinicPreset;
  locale: "en" | "ar";
}) {
  const isAr = locale === "ar";
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    clinic.mapQuery
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  const mapExternalUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    clinic.mapQuery
  )}`;

  const schedule = [
    { dayEn: "Saturday", dayAr: "السبت", hours: isAr ? "٩:٠٠ ص – ١٠:٠٠ م" : "9:00 AM – 10:00 PM", open: true },
    { dayEn: "Sunday", dayAr: "الأحد", hours: isAr ? "٩:٠٠ ص – ١٠:٠٠ م" : "9:00 AM – 10:00 PM", open: true },
    { dayEn: "Monday", dayAr: "الإثنين", hours: isAr ? "٩:٠٠ ص – ١٠:٠٠ م" : "9:00 AM – 10:00 PM", open: true },
    { dayEn: "Tuesday", dayAr: "الثلاثاء", hours: isAr ? "٩:٠٠ ص – ١٠:٠٠ م" : "9:00 AM – 10:00 PM", open: true },
    { dayEn: "Wednesday", dayAr: "الأربعاء", hours: isAr ? "٩:٠٠ ص – ١٠:٠٠ م" : "9:00 AM – 10:00 PM", open: true },
    { dayEn: "Thursday", dayAr: "الخميس", hours: isAr ? "٩:٠٠ ص – ١٠:٠٠ م" : "9:00 AM – 10:00 PM", open: true },
    { dayEn: "Friday", dayAr: "الجمعة", hours: isAr ? "مغلق" : "Closed", open: false },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
    setName("");
    setPhone("");
    setMessage("");
  };

  return (
    <PublicPageShell clinic={clinic} locale={locale}>
      {() => (
        <section className="bg-[#F8FAFC] py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Page Header */}
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F4F0] px-3 py-1 text-xs font-semibold text-[#00685F]">
                <MapPin className="h-3.5 w-3.5 text-[#0D9488]" />
                {isAr ? clinic.district.ar : clinic.district.en}
              </span>
              <h1 className="mt-3 font-display text-headline-lg-mobile font-bold text-[#0F172A] sm:text-headline-lg">
                {isAr ? "تواصل معنا وموقع العيادة" : "Contact Us & Clinic Location"}
              </h1>
              <p className="mt-2 text-body-md text-[#475569]">
                {isAr
                  ? `يسعد فريق استقبال ${clinic.name.ar} بالرد على استفساراتكم وحجز مواعيدكم.`
                  : `Reach our reception team at ${clinic.name.en} by phone, WhatsApp, or visit us directly in Riyadh.`}
              </p>
            </div>

            {/* Top Info Cards */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-lg border border-[#E2E8F0] bg-white p-5 shadow-card">
                <Phone className="h-5 w-5 text-[#0D9488]" />
                <p className="mt-3 text-xs font-semibold text-[#64748B]">
                  {isAr ? "الهاتف" : "Phone"}
                </p>
                <p className="tabular-nums mt-1 font-display text-sm font-bold text-[#0F172A]" dir="ltr">
                  {clinic.phone}
                </p>
              </div>

              <div className="rounded-lg border border-[#E2E8F0] bg-white p-5 shadow-card">
                <MessageCircle className="h-5 w-5 text-[#16A34A]" />
                <p className="mt-3 text-xs font-semibold text-[#64748B]">
                  {isAr ? "واتساب" : "WhatsApp"}
                </p>
                <a
                  href={buildWhatsAppLink(
                    clinic.whatsapp,
                    isAr ? `مرحباً ${clinic.name.ar}` : `Hello ${clinic.name.en}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums mt-1 block font-display text-sm font-bold text-[#16A34A] hover:underline"
                  dir="ltr"
                >
                  {clinic.whatsapp}
                </a>
              </div>

              <div className="rounded-lg border border-[#E2E8F0] bg-white p-5 shadow-card">
                <Mail className="h-5 w-5 text-[#0D9488]" />
                <p className="mt-3 text-xs font-semibold text-[#64748B]">
                  {isAr ? "البريد الإلكتروني" : "Email"}
                </p>
                <p className="mt-1 font-display text-sm font-bold text-[#0F172A]">
                  {clinic.email}
                </p>
              </div>

              <div className="rounded-lg border border-[#E2E8F0] bg-white p-5 shadow-card">
                <MapPin className="h-5 w-5 text-[#0D9488]" />
                <p className="mt-3 text-xs font-semibold text-[#64748B]">
                  {isAr ? "العنوان" : "Address"}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#0F172A]">
                  {isAr ? clinic.address.ar : clinic.address.en}
                </p>
              </div>
            </div>

            {/* Main Split: Google Map + Working Hours (Left) & Contact Form (Right) */}
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Map & Working Hours (7/12) */}
              <div className="space-y-6 lg:col-span-7">
                {/* Embedded Google Map */}
                <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-card">
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#0D9488]" />
                      <span className="font-display text-sm font-bold text-[#0F172A]">
                        {isAr ? "موقع العيادة على خرائط قوقل" : "Clinic Location on Google Maps"}
                      </span>
                    </div>
                    <a
                      href={mapExternalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#00685F] hover:underline"
                    >
                      <span>{isAr ? "فتح في الخرائط" : "Open in Maps"}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <iframe
                    title="Clinic Google Map"
                    src={mapEmbedUrl}
                    className="h-72 w-full border-0 sm:h-80"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                {/* Working Hours Table */}
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-card">
                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-[#0D9488]" />
                    <h2 className="font-display text-base font-bold text-[#0F172A]">
                      {isAr ? "ساعات العمل الأسبوعية" : "Weekly Working Hours"}
                    </h2>
                  </div>
                  <div className="mt-4 divide-y divide-[#F1F5F9]">
                    {schedule.map((row) => (
                      <div
                        key={row.dayEn}
                        className="flex items-center justify-between py-2.5 text-sm"
                      >
                        <span className="font-medium text-[#0F172A]">
                          {isAr ? row.dayAr : row.dayEn}
                        </span>
                        <span
                          className={`tabular-nums rounded-full px-3 py-0.5 text-xs font-semibold ${
                            row.open
                              ? "bg-[#E6F4F0] text-[#00685F]"
                              : "bg-[#FEF2F2] text-[#BA1A1A]"
                          }`}
                        >
                          {row.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Contact Form (5/12) */}
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-card">
                  <h2 className="font-display text-lg font-bold text-[#0F172A]">
                    {isAr ? "أرسل لنا رسالة" : "Send Us a Message"}
                  </h2>
                  <p className="mt-1 text-xs text-[#64748B]">
                    {isAr
                      ? "سيتواصل معك فريق الاستقبال خلال دقائق."
                      : "Our Riyadh reception team responds within minutes during working hours."}
                  </p>

                  {submitted ? (
                    <div className="mt-6 rounded-lg border border-[#BBF7D0] bg-[#F0FDF4] p-5 text-center">
                      <CheckCircle2 className="mx-auto h-8 w-8 text-[#16A34A]" />
                      <h3 className="mt-2 font-display text-base font-bold text-[#14532D]">
                        {isAr ? "تم استلام رسالتك بنجاح!" : "Message Received!"}
                      </h3>
                      <p className="mt-1 text-xs text-[#166534]">
                        {isAr
                          ? "شكراً لتواصلك معنا، سنتصل بك قريباً."
                          : "Thank you for contacting us. Our team will reach out shortly."}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="mt-4 rounded-md bg-[#00685F] px-4 py-2 text-xs font-semibold text-white"
                      >
                        {isAr ? "إرسال رسالة أخرى" : "Send Another Message"}
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#475569]">
                          {isAr ? "الاسم الكامل" : "Full Name"}
                        </label>
                        <input
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={isAr ? "مثال: عبدالله العتيبي" : "e.g. Abdullah Al-Otaibi"}
                          className="mt-1.5 w-full rounded-md border border-[#CBD5E1] px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#475569]">
                          {isAr ? "رقم الجوال (+966)" : "Saudi Mobile (+966)"}
                        </label>
                        <input
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+966 5X XXX XXXX"
                          dir="ltr"
                          className="tabular-nums mt-1.5 w-full rounded-md border border-[#CBD5E1] px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#475569]">
                          {isAr ? "الرسالة أو الاستفسار" : "Your Inquiry"}
                        </label>
                        <textarea
                          required
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder={
                            isAr
                              ? "كيف يمكننا مساعدتك اليوم؟"
                              : "How can our dental team help you today?"
                          }
                          className="mt-1.5 w-full rounded-md border border-[#CBD5E1] px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#00685F] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0D9488]"
                      >
                        <Send className="h-4 w-4" />
                        <span>{isAr ? "إرسال الرسالة" : "Send Message"}</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </PublicPageShell>
  );
}
