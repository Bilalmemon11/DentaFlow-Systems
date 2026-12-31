import { getClinicConfig } from "@/config/clinic.config";
import { ContactPageClient } from "@/components/public/ContactPageClient";

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ clinic?: string }>;
}) {
  const { locale } = await params;
  const { clinic: clinicSlug } = await searchParams;
  const clinic = getClinicConfig(clinicSlug);
  return <ContactPageClient clinic={clinic} locale={locale === "ar" ? "ar" : "en"} />;
}
