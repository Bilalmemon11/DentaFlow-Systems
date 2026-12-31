import { getClinicConfig } from "@/config/clinic.config";
import { PublicClinicPage } from "@/components/public/PublicClinicPage";

export default async function ClinicHomePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ clinic?: string }>;
}) {
  const { locale } = await params;
  const { clinic: clinicSlug } = await searchParams;
  const clinic = getClinicConfig(clinicSlug);
  const safeLocale = locale === "ar" ? "ar" : "en";

  return <PublicClinicPage clinic={clinic} locale={safeLocale} />;
}
