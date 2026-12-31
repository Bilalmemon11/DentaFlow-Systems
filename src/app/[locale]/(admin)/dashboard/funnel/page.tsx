import { getClinicConfig } from "@/config/clinic.config";
import { FunnelClient } from "@/components/dashboard/FunnelClient";

export default async function FunnelPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ clinic?: string }>;
}) {
  const { locale } = await params;
  const { clinic: clinicSlug } = await searchParams;
  const clinic = getClinicConfig(clinicSlug);
  return <FunnelClient clinic={clinic} locale={locale === "ar" ? "ar" : "en"} />;
}
