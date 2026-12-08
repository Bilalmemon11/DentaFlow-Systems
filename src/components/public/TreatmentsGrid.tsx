"use client";

import { useTranslations } from "next-intl";
import {
  Sparkles,
  Smile,
  ShieldPlus,
  Stethoscope,
  Sun,
  HeartHandshake,
  Clock,
  Calendar,
} from "lucide-react";
import type { ClinicPreset, ServicePreset } from "@/config/types";
import { formatSar } from "@/lib/utils";

interface TreatmentsGridProps {
  clinic: ClinicPreset;
  locale: "en" | "ar";
  onBookService: (serviceId: string) => void;
  onAskAiAboutService: (serviceTitle: string) => void;
}

function ServiceIcon({ icon }: { icon: ServicePreset["icon"] }) {
  const cls = "h-5 w-5 text-[#0D9488]";
  switch (icon) {
    case "implant":
      return <ShieldPlus className={cls} />;
    case "smile":
      return <Smile className={cls} />;
    case "aligner":
      return <Sparkles className={cls} />;
    case "root-canal":
      return <Stethoscope className={cls} />;
    case "whitening":
      return <Sun className={cls} />;
    case "pediatric":
      return <HeartHandshake className={cls} />;
  }
}

export function TreatmentsGrid({
  clinic,
  locale,
  onBookService,
  onAskAiAboutService,
}: TreatmentsGridProps) {
  const t = useTranslations("treatments");
  const isAr = locale === "ar";

  return (
    <section id="treatments" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-[#E6F4F0] px-3 py-1 text-xs font-semibold text-[#00685F]">
            {t("badge")}
          </span>
          <h2 className="mt-3 font-display text-headline-lg-mobile font-bold text-[#0F172A] sm:text-headline-lg">
            {t("title")}
          </h2>
          <p className="mt-3 text-body-md text-[#475569]">{t("subtitle")}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {clinic.services.map((service) => {
            const title = isAr ? service.title.ar : service.title.en;
            const desc = isAr ? service.description.ar : service.description.en;
            return (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition duration-150 hover:border-[#0D9488]/60 hover:bg-white hover:shadow-floating"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-md bg-[#E6F4F0]">
                      <ServiceIcon icon={service.icon} />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-[#475569] border border-[#E2E8F0]">
                      <Clock className="h-3.5 w-3.5 text-[#0D9488]" />
                      {t("duration", { mins: service.durationMins })}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-title-lg font-semibold text-[#0F172A]">
                    {title}
                  </h3>
                  <p className="mt-2 text-body-sm text-[#475569]">{desc}</p>
                </div>

                <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-medium text-[#64748B]">
                      {t("startingFrom")}
                    </span>
                    <span className="tabular-nums font-display text-lg font-bold text-[#00685F]">
                      {formatSar(service.priceFromSar, locale)}
                    </span>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onBookService(service.id)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-md bg-[#00685F] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#0D9488]"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      {t("bookTreatment")}
                    </button>
                    <button
                      type="button"
                      onClick={() => onAskAiAboutService(title)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3 py-2 text-xs font-semibold text-[#0F172A] transition hover:border-[#0D9488] hover:text-[#00685F]"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#0D9488]" />
                      {t("askAi")}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
