"use client";

import { useTranslations } from "next-intl";
import { Award, Calendar, Languages } from "lucide-react";
import type { ClinicPreset } from "@/config/types";

interface DoctorsSectionProps {
  clinic: ClinicPreset;
  locale: "en" | "ar";
  onBookDoctor: (doctorId: string) => void;
}

export function DoctorsSection({
  clinic,
  locale,
  onBookDoctor,
}: DoctorsSectionProps) {
  const t = useTranslations("doctors");
  const isAr = locale === "ar";

  return (
    <section id="doctors" className="bg-[#F8FAFC] py-16 lg:py-20">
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

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {clinic.doctors.map((doctor) => (
            <div
              key={doctor.id}
              className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-white shadow-card transition duration-150 hover:shadow-floating"
            >
              <div className="relative h-60 w-full bg-[#F1F5F9]">
                <img
                  src={doctor.avatarUrl}
                  alt={isAr ? doctor.name.ar : doctor.name.en}
                  className="h-full w-full object-cover object-top"
                />
                <span className="absolute bottom-3 start-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#00685F] shadow-sm backdrop-blur">
                  <Award className="h-3.5 w-3.5 text-[#0D9488]" />
                  {t("experience", { years: doctor.experienceYears })}
                </span>
              </div>

              <div className="p-6">
                <h3 className="font-display text-title-lg font-semibold text-[#0F172A]">
                  {isAr ? doctor.name.ar : doctor.name.en}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#0D9488]">
                  {isAr ? doctor.specialty.ar : doctor.specialty.en}
                </p>
                <p className="mt-2 text-xs text-[#64748B]">{doctor.credentials}</p>

                <div className="mt-4 flex items-center gap-1.5 text-xs text-[#475569]">
                  <Languages className="h-3.5 w-3.5 text-[#0D9488]" />
                  <span>{doctor.languages.join(" • ")}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onBookDoctor(doctor.id)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#E6F4F0] px-4 py-2.5 text-sm font-semibold text-[#00685F] transition hover:bg-[#00685F] hover:text-white"
                >
                  <Calendar className="h-4 w-4" />
                  {t("bookWithDoctor")}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
