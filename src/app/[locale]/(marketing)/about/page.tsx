import { getClinicConfig } from "@/config/clinic.config";
import { AboutPageClient } from "@/components/public/AboutPageClient";

export default async function AboutPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ clinic?: string }>;
}) {
  const { locale } = await params;
  const { clinic: clinicSlug } = await searchParams;
  const clinic = getClinicConfig(clinicSlug);
  return <AboutPageClient clinic={clinic} locale={locale === "ar" ? "ar" : "en"} />;
}
