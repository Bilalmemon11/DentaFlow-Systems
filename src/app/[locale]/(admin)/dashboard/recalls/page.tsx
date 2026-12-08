import { getClinicConfig } from "@/config/clinic.config";
import { RecallsClient } from "@/components/dashboard/RecallsClient";

export default async function RecallsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ clinic?: string }>;
}) {
  const { locale } = await params;
  const { clinic: clinicSlug } = await searchParams;
  const clinic = getClinicConfig(clinicSlug);
  return <RecallsClient clinic={clinic} locale={locale === "ar" ? "ar" : "en"} />;
}
