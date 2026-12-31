"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Stethoscope,
  Twitter,
  Camera,
} from "lucide-react";
import type { ClinicPreset } from "@/config/types";

interface InsuranceAndFooterProps {
  clinic: ClinicPreset;
  locale: "en" | "ar";
}

export function InsuranceAndFooter({ clinic, locale }: InsuranceAndFooterProps) {
  const tIns = useTranslations("insurance");
  const tFoot = useTranslations("footer");
  const tNav = useTranslations("nav");
  const searchParams = useSearchParams();
  const isAr = locale === "ar";

  const clinicParam = searchParams.get("clinic");
  const qs = clinicParam ? `?clinic=${clinicParam}` : "";

  return (
    <>
      {/* Saudi Insurance Providers Strip */}
      <section id="insurance" className="border-y border-[#E2E8F0] bg-white py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
          <div>
            <h3 className="font-display text-title-lg font-semibold text-[#0F172A]">
              {tIns("title")}
            </h3>
            <p className="mt-1 text-sm text-[#475569]">{tIns("subtitle")}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {clinic.acceptedInsurance.map((provider) => (
              <div
                key={provider}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3 text-sm font-bold text-[#0F172A]"
              >
                <ShieldCheck className="h-4 w-4 text-[#0D9488]" />
                <span>{provider}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional 4-Column Footer with Social Media Icons */}
      <footer className="bg-[#0F172A] pt-16 pb-8 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
          {/* Column 1: Brand & Social Icons */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#0D9488] text-white">
                <Stethoscope className="h-5 w-5" />
              </div>
              <div>
                <h4 className="font-display text-lg font-bold text-white">
                  {isAr ? clinic.name.ar : clinic.name.en}
                </h4>
                <p className="text-xs text-[#6BD8CB]">
                  {isAr ? clinic.district.ar : clinic.district.en}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
              {isAr ? clinic.tagline.ar : clinic.tagline.en}
            </p>

            {/* Social Media Icons */}
            <div className="mt-5">
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                {tFoot("followUs")}
              </p>
              <div className="flex items-center gap-2.5">
                <a
                  href={clinic.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#334155] bg-[#1E293B] text-[#CBD5E1] transition hover:border-[#0D9488] hover:bg-[#0D9488] hover:text-white"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={clinic.socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#334155] bg-[#1E293B] text-[#CBD5E1] transition hover:border-[#0D9488] hover:bg-[#0D9488] hover:text-white"
                >
                  <Twitter className="h-4 w-4" />
                </a>
                <a
                  href={clinic.socialLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#334155] bg-[#1E293B] text-[#4ADE80] transition hover:border-[#16A34A] hover:bg-[#16A34A] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                {clinic.socialLinks.snapchat && (
                  <a
                    href={clinic.socialLinks.snapchat}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Snapchat"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#334155] bg-[#1E293B] text-[#FACC15] transition hover:border-[#FACC15] hover:bg-[#FACC15] hover:text-[#0F172A]"
                  >
                    <Camera className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h5 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {tFoot("quickLinks")}
            </h5>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD5E1]">
              <li>
                <Link href={`/${locale}${qs}#treatments`} className="transition hover:text-[#6BD8CB]">
                  {tNav("treatments")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about${qs}`} className="transition hover:text-[#6BD8CB]">
                  {tNav("about")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/reviews${qs}`} className="transition hover:text-[#6BD8CB]">
                  {tNav("reviews")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/gallery${qs}`} className="transition hover:text-[#6BD8CB]">
                  {tNav("gallery")}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact${qs}`} className="transition hover:text-[#6BD8CB]">
                  {tNav("contactUs")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Working Hours & Location */}
          <div>
            <h5 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {tFoot("hours")}
            </h5>
            <div className="mt-4 space-y-3 text-sm text-[#CBD5E1]">
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#6BD8CB]" />
                <div>
                  <p>{isAr ? clinic.workingHours.ar : clinic.workingHours.en}</p>
                  <p className="mt-1 text-xs text-[#94A3B8]">{tFoot("fridayClosed")}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6BD8CB]" />
                <p>{isAr ? clinic.address.ar : clinic.address.en}</p>
              </div>
            </div>
          </div>

          {/* Column 4: Direct Contact */}
          <div>
            <h5 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              {tFoot("contact")}
            </h5>
            <div className="mt-4 space-y-3 text-sm text-[#CBD5E1]">
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#6BD8CB]" />
                <span className="tabular-nums" dir="ltr">
                  {clinic.phone}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#4ADE80]" />
                <a
                  href={clinic.socialLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums text-[#6BD8CB] hover:underline"
                  dir="ltr"
                >
                  {clinic.whatsapp}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#6BD8CB]" />
                <span>{clinic.email}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-[#1E293B] px-4 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:px-6 lg:px-8">
          <span>
            © {new Date().getFullYear()} {isAr ? clinic.name.ar : clinic.name.en}.{" "}
            {tFoot("rights")}
          </span>
          <span>{tFoot("poweredBy")}</span>
        </div>
      </footer>
    </>
  );
}
