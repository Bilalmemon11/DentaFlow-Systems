import { getClinicConfig } from "@/config/clinic.config";
import { PatientsClient } from "@/components/dashboard/PatientsClient";

export default async function PatientsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ clinic?: string }>;
}) {
  const { locale } = await params;
  const { clinic: clinicSlug } = await searchParams;
  const clinic = getClinicConfig(clinicSlug);
  return <PatientsClient clinic={clinic} locale={locale === "ar" ? "ar" : "en"} />;
}
