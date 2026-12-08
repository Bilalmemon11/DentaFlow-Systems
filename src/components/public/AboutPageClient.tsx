"use client";

import { Award, Calendar, CheckCircle2, HeartHandshake, ShieldCheck, Sparkles, Users } from "lucide-react";
import type { ClinicPreset } from "@/config/types";
import { PublicPageShell } from "./PublicPageShell";
import { DoctorsSection } from "./DoctorsSection";

export function AboutPageClient({
  clinic,
  locale,
}: {
  clinic: ClinicPreset;
  locale: "en" | "ar";
}) {
  const isAr = locale === "ar";

  const stats = [
    { value: "12,000+", label: isAr ? "مريض سعيد في الرياض" : "Happy Riyadh Patients", icon: Users },
    { value: `${clinic.googleRating}/5.0`, label: isAr ? "تقييم قوقل المعتمد" : "Verified Google Rating", icon: Award },
    { value: "30 sec", label: isAr ? "حجز فوري بالذكاء الاصطناعي" : "Instant AI Booking", icon: Sparkles },
    { value: "100%", label: isAr ? "تعقيم بمعايير عالمية" : "Sterilization Standards", icon: ShieldCheck },
  ];

  const pillars = [
    {
      title: isAr ? "تقنيات تشخيص رقمية ثلاثية الأبعاد" : "3D Digital Diagnostics & CBCT",
      desc: isAr
        ? "نستخدم أحدث أجهزة التصوير ثلاثي الأبعاد والمسح الرقمي للأسنان لضمان دقة العلاج بدون انطباعات تقليدية مزعجة."
        : "Every treatment plan uses digital intraoral scanning and 3D CBCT imaging for pinpoint accuracy and maximum comfort.",
    },
    {
      title: isAr ? "استشاريون حاصلون على البورد السعودي" : "Saudi Board & Fellowship Consultants",
      desc: isAr
        ? "فريق طبي متخصص في زراعة الأسنان، تجميل الابتسامة، التقويم، وعلاج الجذور باللغتين العربية والإنجليزية."
        : "Specialist-led care across implants, veneers, orthodontics, and endodontics with bilingual Arabic/English consultations.",
    },
    {
      title: isAr ? "تجربة مريض مريحة وشفافة" : "Transparent SAR Pricing & Insurance",
      desc: isAr
        ? "أسعار واضحة بالريال السعودي وقبول مباشر لتأمين بوبا العربية والتعاونية وميدغلف."
        : "Upfront Saudi Riyal treatment plans with direct approval for Bupa Arabia, Tawuniya, and Medgulf.",
    },
  ];

  return (
    <PublicPageShell clinic={clinic} locale={locale}>
      {({ openBooking, openChat }) => (
        <>
          {/* Hero Banner */}
          <section className="border-b border-[#E2E8F0] bg-white py-14 lg:py-20">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F4F0] px-3 py-1 text-xs font-semibold text-[#00685F]">
                  <HeartHandshake className="h-3.5 w-3.5 text-[#0D9488]" />
                  {isAr ? `عن ${clinic.name.ar}` : `About ${clinic.name.en}`}
                </span>
                <h1 className="mt-4 font-display text-headline-lg-mobile font-bold text-[#0F172A] sm:text-display-lg">
                  {isAr
                    ? `رعاية أسنان متكاملة بمعايير عالمية في ${clinic.district.ar}`
                    : `Clinical Precision & Warm Dental Care in ${clinic.district.en}`}
                </h1>
                <p className="mt-4 text-body-lg text-[#475569]">
                  {isAr
                    ? `تأسست ${clinic.name.ar} لتقديم تجربة علاجية مريحة وسريعة في قلب الرياض، تجمع بين نخبة الاستشاريين وأحدث التقنيات الرقمية.`
                    : `${clinic.name.en} was built to transform dental visits in Riyadh—combining consultant-level expertise, gentle pain-free protocols, and instant bilingual digital access.`}
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openBooking()}
                    className="inline-flex items-center gap-2 rounded-md bg-[#00685F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0D9488]"
                  >
                    <Calendar className="h-4 w-4" />
                    {isAr ? "احجز موعدك الآن" : "Book a Consultation"}
                  </button>
                  <button
                    type="button"
                    onClick={openChat}
                    className="inline-flex items-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] hover:border-[#0D9488]"
                  >
                    <Sparkles className="h-4 w-4 text-[#0D9488]" />
                    {isAr ? "تحدث مع المساعد الذكي" : "Ask Our AI Assistant"}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <img
                  src={clinic.heroImageUrl}
                  alt={isAr ? clinic.name.ar : clinic.name.en}
                  className="h-80 w-full rounded-xl border border-[#E2E8F0] object-cover shadow-floating"
                />
              </div>
            </div>
          </section>

          {/* Stats Strip */}
          <section className="bg-[#F8FAFC] py-12">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
              {stats.map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.label}
                    className="rounded-lg border border-[#E2E8F0] bg-white p-5 shadow-card"
                  >
                    <Icon className="h-5 w-5 text-[#0D9488]" />
                    <p className="tabular-nums mt-3 font-display text-2xl font-bold text-[#0F172A]">
                      {s.value}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#64748B]">{s.label}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Why Choose Us Pillars */}
          <section className="bg-white py-14">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                {isAr ? "لماذا يختارنا مرضى الرياض؟" : "Why Riyadh Families Trust Us"}
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                {pillars.map((p) => (
                  <div
                    key={p.title}
                    className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-6"
                  >
                    <CheckCircle2 className="h-5 w-5 text-[#0D9488]" />
                    <h3 className="mt-3 font-display text-base font-bold text-[#0F172A]">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#475569]">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <DoctorsSection
            clinic={clinic}
            locale={locale}
            onBookDoctor={(doctorId) => openBooking({ doctorId })}
          />
        </>
      )}
    </PublicPageShell>
  );
}
