import { getClinicConfig } from "@/config/clinic.config";
import { OverviewClient } from "@/components/dashboard/OverviewClient";

export default async function DashboardOverviewPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ clinic?: string }>;
}) {
  const { locale } = await params;
  const { clinic: clinicSlug } = await searchParams;
  const clinic = getClinicConfig(clinicSlug);
  return <OverviewClient clinic={clinic} locale={locale === "ar" ? "ar" : "en"} />;
}
