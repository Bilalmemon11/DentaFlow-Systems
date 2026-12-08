import { getClinicConfig } from "@/config/clinic.config";
import { AppointmentsClient } from "@/components/dashboard/AppointmentsClient";

export default async function AppointmentsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ clinic?: string }>;
}) {
  const { locale } = await params;
  const { clinic: clinicSlug } = await searchParams;
  const clinic = getClinicConfig(clinicSlug);
  return <AppointmentsClient clinic={clinic} locale={locale === "ar" ? "ar" : "en"} />;
}
