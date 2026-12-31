import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { Red_Hat_Display, Instrument_Sans, Cairo } from "next/font/google";
import { routing } from "@/i18n/routing";
import { getClinicConfig } from "@/config/clinic.config";
import "../globals.css";

const redHatDisplay = Red_Hat_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const clinic = getClinicConfig();
  const isAr = locale === "ar";
  return {
    title: isAr
      ? `${clinic.name.ar} — ${clinic.district.ar}`
      : `${clinic.name.en} — ${clinic.district.en}`,
    description: isAr ? clinic.tagline.ar : clinic.tagline.en,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "ar")) {
    notFound();
  }

  const messages = await getMessages();
  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <html
      lang={locale}
      dir={dir}
      className={`${redHatDisplay.variable} ${instrumentSans.variable} ${cairo.variable} scroll-smooth`}
    >
      <body
        className={`min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased ${
          locale === "ar" ? "font-arabic" : "font-body"
        }`}
      >
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
