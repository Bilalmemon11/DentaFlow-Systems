import { getClinicConfig } from "@/config/clinic.config";
import { SettingsClient } from "@/components/dashboard/SettingsClient";

export default async function SettingsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ clinic?: string }>;
}) {
  const { locale } = await params;
  const { clinic: clinicSlug } = await searchParams;
  const clinic = getClinicConfig(clinicSlug);
  return <SettingsClient clinic={clinic} locale={locale === "ar" ? "ar" : "en"} />;
}
