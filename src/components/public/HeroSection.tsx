"use client";

import { useTranslations } from "next-intl";
import { Calendar, CheckCircle2, Clock, Sparkles, Star } from "lucide-react";
import type { ClinicPreset } from "@/config/types";

interface HeroSectionProps {
  clinic: ClinicPreset;
  locale: "en" | "ar";
  onOpenBooking: (preselectedTime?: string) => void;
  onOpenChat: () => void;
}

const LIVE_PREVIEW_SLOTS = [
  { time: "17:00", labelEn: "5:00 PM", labelAr: "٥:٠٠ م" },
  { time: "18:30", labelEn: "6:30 PM", labelAr: "٦:٣٠ م" },
  { time: "20:00", labelEn: "8:00 PM", labelAr: "٨:٠٠ م" },
];

export function HeroSection({
  clinic,
  locale,
  onOpenBooking,
  onOpenChat,
}: HeroSectionProps) {
  const t = useTranslations("hero");
  const isAr = locale === "ar";

  return (
    <section className="relative overflow-hidden bg-[#F8FAFC] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left Column (7/12) */}
        <div className="lg:col-span-7">
          {/* Google 4.8 Rating Badge */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 shadow-card">
            <div className="flex items-center gap-0.5 text-[#F59E0B]">
              <Star className="h-4 w-4 fill-[#F59E0B]" />
              <span className="tabular-nums text-sm font-bold text-[#0F172A] ms-1">
                {clinic.googleRating.toFixed(1)}
              </span>
            </div>
            <span className="text-xs text-[#64748B]">•</span>
            <span className="text-xs font-semibold text-[#475569]">
              {t("ratingBadge")} ({clinic.reviewCount}+ {t("reviews")})
            </span>
          </div>

          {/* Hero Headline */}
          <h1 className="font-display text-display-lg-mobile font-bold tracking-tight text-[#0F172A] sm:text-display-lg">
            {isAr ? clinic.tagline.ar : clinic.tagline.en}
          </h1>

          {/* Hero Subcopy */}
          <p className="mt-5 max-w-2xl text-body-lg text-[#475569]">
            {isAr
              ? `استشاريون سعوديون في ${clinic.district.ar}. احجز موعدك أونلاين أو عبر المساعد الذكي مع تأكيد فوري بالواتساب.`
              : `Trusted Saudi Board dental consultants in ${clinic.district.en}. Book online in 30 seconds or chat with our bilingual AI assistant for instant confirmation.`}
          </p>

          {/* Dual CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-2 rounded-md bg-[#00685F] px-6 py-3.5 text-base font-semibold text-white shadow-sm transition duration-150 hover:bg-[#0D9488]"
            >
              <Calendar className="h-5 w-5" />
              <span>{t("bookNow")}</span>
            </button>

            <button
              type="button"
              onClick={onOpenChat}
              className="inline-flex items-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-6 py-3.5 text-base font-semibold text-[#0F172A] transition duration-150 hover:border-[#0D9488] hover:bg-[#E6F4F0] hover:text-[#00685F]"
            >
              <Sparkles className="h-5 w-5 text-[#0D9488]" />
              <span>{t("askAi")}</span>
            </button>
          </div>

          {/* Trust Micro-Badges */}
          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-[#475569]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
              <span>{t("instantConfirm")}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-[#0D9488]" />
              <span>{t("acceptedInsurance")}</span>
            </div>
          </div>
        </div>

        {/* Right Column (5/12): Clinic Photo + Floating Glass Card */}
        <div className="relative lg:col-span-5">
          <div className="relative overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-floating">
            <img
              src={clinic.heroImageUrl}
              alt={isAr ? clinic.name.ar : clinic.name.en}
              className="h-[360px] w-full object-cover sm:h-[420px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/40 via-transparent to-transparent" />

            {/* Floating Glass Availability Card */}
            <div className="absolute inset-x-4 bottom-4 rounded-lg border border-white/60 bg-white/95 p-4 shadow-floating backdrop-blur-md">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#0D9488]" />
                  <span className="text-sm font-semibold text-[#0F172A]">
                    {t("availabilityTitle")}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F4F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#00685F]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#16A34A]" />
                  {t("availabilityLive")}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {LIVE_PREVIEW_SLOTS.map((slot) => (
                  <button
                    key={slot.time}
                    type="button"
                    onClick={() => onOpenBooking(slot.time)}
                    className="tabular-nums rounded-md border border-[#E2E8F0] bg-[#F8FAFC] py-2 text-center text-xs font-semibold text-[#0F172A] transition hover:border-[#00685F] hover:bg-[#00685F] hover:text-white"
                  >
                    {isAr ? slot.labelAr : slot.labelEn}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
