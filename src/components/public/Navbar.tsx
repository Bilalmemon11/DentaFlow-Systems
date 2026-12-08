"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  Calendar,
  Globe,
  Menu,
  MessageCircle,
  ShieldCheck,
  Stethoscope,
  X,
} from "lucide-react";
import type { ClinicPreset } from "@/config/types";
import { buildWhatsAppLink } from "@/lib/notifications/whatsapp";

interface NavbarProps {
  clinic: ClinicPreset;
  locale: "en" | "ar";
  onOpenBooking: () => void;
}

export function Navbar({ clinic, locale, onOpenBooking }: NavbarProps) {
  const t = useTranslations("nav");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isAr = locale === "ar";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleLocale = () => {
    const nextLocale = isAr ? "en" : "ar";
    const segments = pathname.split("/");
    segments[1] = nextLocale;
    const nextPath = segments.join("/") || `/${nextLocale}`;
    const qs = searchParams.toString();
    router.push(qs ? `${nextPath}?${qs}` : nextPath);
  };

  const clinicParam = searchParams.get("clinic");
  const qs = clinicParam ? `?clinic=${clinicParam}` : "";
  const adminHref = `/${locale}/dashboard${qs}`;

  const waHref = buildWhatsAppLink(
    clinic.whatsapp,
    isAr
      ? `مرحباً ${clinic.name.ar}، أود الاستفسار عن المواعيد المتاحة.`
      : `Hello ${clinic.name.en}, I would like to inquire about available appointments.`
  );

  const navLinks = [
    { href: `/${locale}${qs}#treatments`, label: t("treatments") },
    { href: `/${locale}${qs}#doctors`, label: t("doctors") },
    { href: `/${locale}/about${qs}`, label: t("about") },
    { href: `/${locale}/reviews${qs}`, label: t("reviews") },
    { href: `/${locale}/gallery${qs}`, label: t("gallery") },
    { href: `/${locale}/contact${qs}`, label: t("contactUs") },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
        {/* Brand + District Badge */}
        <Link href={`/${locale}${qs}`} className="flex min-w-0 items-center gap-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#00685F] text-white shadow-sm sm:h-9 sm:w-9">
            <Stethoscope className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div className="min-w-0 leading-tight">
            <span className="block truncate font-display text-sm font-bold text-[#0F172A] sm:text-base">
              {isAr ? clinic.shortName.ar : clinic.shortName.en}
            </span>
            <span className="inline-flex max-w-full items-center gap-1 truncate rounded-full bg-[#E6F4F0] px-1.5 py-0.5 text-[10px] font-semibold text-[#00685F] sm:px-2 sm:text-[11px]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D9488]" />
              <span className="truncate">{isAr ? clinic.district.ar : clinic.district.en}</span>
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-4 text-sm font-medium text-[#475569] lg:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap transition-colors hover:text-[#00685F]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={adminHref}
            className="inline-flex items-center gap-1 whitespace-nowrap text-[#00685F] hover:underline"
          >
            <ShieldCheck className="h-4 w-4" />
            {t("adminPortal")}
          </Link>
        </nav>

        {/* Right Controls: Language Toggle, WhatsApp, Book CTA, Mobile Hamburger */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-[11px] font-semibold text-[#0F172A] transition hover:border-[#0D9488] hover:bg-[#E6F4F0] sm:px-3 sm:text-xs"
          >
            <Globe className="h-3.5 w-3.5 text-[#0D9488]" />
            <span>{t("switchLang")}</span>
          </button>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("whatsappEmergency")}
            className="hidden h-9 w-9 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#16A34A] transition hover:bg-[#F0FDF4] sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={onOpenBooking}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-[#00685F] px-3 py-2 text-xs font-semibold text-white shadow-sm transition duration-150 hover:bg-[#0D9488] sm:px-4 sm:text-sm"
          >
            <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            <span className="sm:hidden">{isAr ? "احجز" : "Book"}</span>
            <span className="hidden sm:inline">{t("bookAppointment")}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F1F5F9] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E2E8F0] bg-white px-4 py-3 shadow-floating lg:hidden">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-[#0F172A] hover:bg-[#E6F4F0] hover:text-[#00685F]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={adminHref}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-semibold text-[#00685F] hover:bg-[#E6F4F0]"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>{t("adminPortal")}</span>
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-semibold text-[#16A34A] hover:bg-[#F0FDF4]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t("whatsappEmergency")}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
