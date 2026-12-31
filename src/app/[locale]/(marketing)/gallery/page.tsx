import { getClinicConfig } from "@/config/clinic.config";
import { GalleryPageClient } from "@/components/public/GalleryPageClient";

export default async function GalleryPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ clinic?: string }>;
}) {
  const { locale } = await params;
  const { clinic: clinicSlug } = await searchParams;
  const clinic = getClinicConfig(clinicSlug);
  return <GalleryPageClient clinic={clinic} locale={locale === "ar" ? "ar" : "en"} />;
}
