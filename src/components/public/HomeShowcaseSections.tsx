"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Clock,
  HeartHandshake,
  Image as ImageIcon,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import type { ClinicPreset } from "@/config/types";
import { buildWhatsAppLink } from "@/lib/notifications/whatsapp";

interface SectionProps {
  clinic: ClinicPreset;
  locale: "en" | "ar";
}

function useClinicQuery() {
  const searchParams = useSearchParams();
  const c = searchParams.get("clinic");
  return c ? `?clinic=${c}` : "";
}

export function AboutPreviewSection({ clinic, locale }: SectionProps) {
  const isAr = locale === "ar";
  const qs = useClinicQuery();

  const stats = [
    { value: "12,000+", label: isAr ? "مريض سعيد" : "Happy Patients", icon: Users },
    { value: `${clinic.googleRating}/5.0`, label: isAr ? "تقييم قوقل" : "Google Rating", icon: Award },
    { value: "30s", label: isAr ? "حجز بالذكاء الاصطناعي" : "AI Booking", icon: Sparkles },
    { value: "100%", label: isAr ? "معايير التعقيم" : "Sterilization", icon: ShieldCheck },
  ];

  return (
    <section className="border-t border-[#E2E8F0] bg-white py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F4F0] px-3 py-1 text-xs font-semibold text-[#00685F]">
            <HeartHandshake className="h-3.5 w-3.5 text-[#0D9488]" />
            {isAr ? "من نحن" : "About Our Clinic"}
          </span>
          <h2 className="mt-3 font-display text-headline-lg-mobile font-bold text-[#0F172A] sm:text-headline-lg">
            {isAr
              ? `رعاية أسنان متخصصة في ${clinic.district.ar}`
              : `Trusted Specialist Care in ${clinic.district.en}`}
          </h2>
          <p className="mt-3 text-body-md text-[#475569]">
            {isAr
              ? `نجمع في ${clinic.name.ar} بين استشاريي البورد السعودي وأحدث تقنيات التشخيص ثلاثي الأبعاد لتجربة علاجية مريحة وسريعة.`
              : `At ${clinic.name.en}, our Saudi Board consultants combine 3D digital diagnostics with gentle, transparent care for Riyadh families.`}
          </p>
          <Link
            href={`/${locale}/about${qs}`}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#00685F] hover:underline"
          >
            <span>{isAr ? "اعرف المزيد عن العيادة" : "Read More About Us"}</span>
            {isAr ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-6">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5"
              >
                <Icon className="h-5 w-5 text-[#0D9488]" />
                <p className="tabular-nums mt-2 font-display text-2xl font-bold text-[#0F172A]">
                  {s.value}
                </p>
                <p className="text-xs font-medium text-[#64748B]">{s.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function GalleryPreviewSection({ clinic, locale }: SectionProps) {
  const isAr = locale === "ar";
  const qs = useClinicQuery();

  const photos = [
    {
      url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=700&q=80",
      title: isAr ? "غرفة العلاج الحديثة" : "VIP Treatment Suite",
    },
    {
      url: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=700&q=80",
      title: isAr ? "جهاز المسح الرقمي 3D" : "3D Digital CBCT Scanner",
    },
    {
      url: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=700&q=80",
      title: isAr ? "نتائج ابتسامة هوليوود" : "Hollywood Smile Results",
    },
  ];

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F4F0] px-3 py-1 text-xs font-semibold text-[#00685F]">
              <ImageIcon className="h-3.5 w-3.5 text-[#0D9488]" />
              {isAr ? "معرض الصور" : "Clinic Gallery"}
            </span>
            <h2 className="mt-3 font-display text-headline-lg-mobile font-bold text-[#0F172A] sm:text-headline-lg">
              {isAr ? `جولة داخل ${clinic.shortName.ar}` : `Inside ${clinic.shortName.en}`}
            </h2>
          </div>
          <Link
            href={`/${locale}/gallery${qs}`}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#0D9488] hover:text-[#00685F]"
          >
            <span>{isAr ? "عرض المعرض / إضافة صور" : "View Full Gallery & Add Photos"}</span>
            {isAr ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {photos.map((p) => (
            <Link
              key={p.title}
              href={`/${locale}/gallery${qs}`}
              className="group overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] shadow-card"
            >
              <div className="h-56 overflow-hidden">
                <img
                  src={p.url}
                  alt={p.title}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4">
                <p className="text-sm font-semibold text-[#0F172A]">{p.title}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ReviewsPreviewSection({ clinic, locale }: SectionProps) {
  const isAr = locale === "ar";
  const qs = useClinicQuery();

  const topReviews = [
    {
      author: "Noura Al-Otaibi",
      tag: isAr ? "ابتسامة هوليوود" : "Hollywood Smile",
      text: isAr
        ? "حجزت عن طريق المساعد الذكي في أقل من ٣٠ ثانية! النتيجة طبيعية جداً."
        : "Booked via the AI assistant in under 30 seconds! Completely natural veneer results.",
    },
    {
      author: "Abdullah Al-Harbi",
      tag: isAr ? "زراعة الأسنان" : "Dental Implants",
      text: isAr
        ? "زراعة أسنان بدون ألم مع موافقة فورية لتأمين بوبا العربية."
        : "Zero pain during 3D guided implant placement and instant Bupa Arabia approval.",
    },
    {
      author: "Reem Al-Dosari",
      tag: isAr ? "تبييض بالليزر" : "Laser Whitening",
      text: isAr
        ? "مواعيد مسائية مريحة وتفتيح رائع في جلسة واحدة."
        : "Convenient Riyadh evening slots and 5 shades brighter in one Zoom session.",
    },
  ];

  return (
    <section className="bg-[#F8FAFC] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-semibold text-[#B45309]">
              <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
              {clinic.googleRating.toFixed(1)} Google Rating ({clinic.reviewCount}+)
            </span>
            <h2 className="mt-3 font-display text-headline-lg-mobile font-bold text-[#0F172A] sm:text-headline-lg">
              {isAr ? "آراء مرضانا في الرياض" : "What Our Riyadh Patients Say"}
            </h2>
          </div>

          <Link
            href={`/${locale}/reviews${qs}`}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#0D9488] hover:text-[#00685F]"
          >
            <span>{isAr ? "عرض جميع التقييمات" : "See All Customer Reviews"}</span>
            {isAr ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {topReviews.map((r) => (
            <div
              key={r.author}
              className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-white p-6 shadow-card"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-[#F59E0B]">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="h-4 w-4 fill-[#F59E0B]" />
                    ))}
                  </div>
                  <span className="rounded-full bg-[#E6F4F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#00685F]">
                    {r.tag}
                  </span>
                </div>
                <p className="mt-4 text-sm text-[#1E293B]">&ldquo;{r.text}&rdquo;</p>
              </div>
              <p className="mt-4 border-t border-[#F1F5F9] pt-3 text-xs font-bold text-[#0F172A]">
                {r.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactMapPreviewSection({ clinic, locale }: SectionProps) {
  const isAr = locale === "ar";
  const qs = useClinicQuery();

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    clinic.mapQuery
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  return (
    <section className="border-t border-[#E2E8F0] bg-white py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-4 lg:col-span-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F4F0] px-3 py-1 text-xs font-semibold text-[#00685F]">
            <MapPin className="h-3.5 w-3.5 text-[#0D9488]" />
            {isAr ? "تواصل معنا" : "Contact & Location"}
          </span>
          <h2 className="font-display text-headline-lg-mobile font-bold text-[#0F172A] sm:text-headline-lg">
            {isAr ? `زورونا في ${clinic.district.ar}` : `Visit Us in ${clinic.district.en}`}
          </h2>
          <p className="text-sm text-[#475569]">
            {isAr ? clinic.address.ar : clinic.address.en}
          </p>

          <div className="space-y-2.5 pt-2 text-sm">
            <div className="flex items-center gap-2.5 text-[#0F172A]">
              <Clock className="h-4 w-4 text-[#0D9488]" />
              <span>{isAr ? clinic.workingHours.ar : clinic.workingHours.en}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#0F172A]">
              <Phone className="h-4 w-4 text-[#0D9488]" />
              <span className="tabular-nums" dir="ltr">
                {clinic.phone}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href={`/${locale}/contact${qs}`}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#00685F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0D9488]"
            >
              <span>{isAr ? "صفحة التواصل والخريطة" : "Contact Us & Hours"}</span>
              {isAr ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
            </Link>
            <a
              href={buildWhatsAppLink(clinic.whatsapp, isAr ? "مرحباً" : "Hello")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#16A34A] px-4 py-2.5 text-sm font-semibold text-[#16A34A] hover:bg-[#F0FDF4]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#E2E8F0] shadow-card lg:col-span-7">
          <iframe
            title="Clinic Location Preview"
            src={mapEmbedUrl}
            className="h-72 w-full border-0 sm:h-80"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
