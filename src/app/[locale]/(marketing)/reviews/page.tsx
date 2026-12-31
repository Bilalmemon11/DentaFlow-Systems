import { getClinicConfig } from "@/config/clinic.config";
import { ReviewsPageClient } from "@/components/public/ReviewsPageClient";

export default async function ReviewsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ clinic?: string }>;
}) {
  const { locale } = await params;
  const { clinic: clinicSlug } = await searchParams;
  const clinic = getClinicConfig(clinicSlug);
  return <ReviewsPageClient clinic={clinic} locale={locale === "ar" ? "ar" : "en"} />;
}
