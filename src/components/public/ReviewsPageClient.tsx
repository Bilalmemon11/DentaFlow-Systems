"use client";

import { useState } from "react";
import { Calendar, CheckCircle2, MessageSquarePlus, Star } from "lucide-react";
import type { ClinicPreset } from "@/config/types";
import { PublicPageShell } from "./PublicPageShell";

interface ReviewItem {
  id: string;
  author: string;
  treatmentEn: string;
  treatmentAr: string;
  rating: number;
  dateEn: string;
  dateAr: string;
  textEn: string;
  textAr: string;
}

const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: "r1",
    author: "Noura Al-Otaibi",
    treatmentEn: "Hollywood Smile",
    treatmentAr: "ابتسامة هوليوود",
    rating: 5,
    dateEn: "2 weeks ago",
    dateAr: "منذ أسبوعين",
    textEn: "Booked through the AI assistant in under 30 seconds! Dr. Noura explained every step of my E-max veneers clearly and the result looks completely natural.",
    textAr: "حجزت عن طريق المساعد الذكي في أقل من ٣٠ ثانية! الدكتورة نورة شرحت لي كل خطوة والنتيجة طبيعية جداً.",
  },
  {
    id: "r2",
    author: "Abdullah Al-Harbi",
    treatmentEn: "Dental Implants",
    treatmentAr: "زراعة الأسنان",
    rating: 5,
    dateEn: "1 month ago",
    dateAr: "منذ شهر",
    textEn: "Zero pain during my 3D guided implant placement. The clinic is spotless and Bupa Arabia approval was handled at reception in 5 minutes.",
    textAr: "زراعة أسنان بدون أي ألم بتقنية التوجيه الرقمي. العيادة نظيفة جداً وتمت موافقة تأمين بوبا خلال ٥ دقائق.",
  },
  {
    id: "r3",
    author: "Reem Al-Dosari",
    treatmentEn: "Laser Whitening",
    treatmentAr: "تبييض الأسنان بالليزر",
    rating: 5,
    dateEn: "3 weeks ago",
    dateAr: "منذ ٣ أسابيع",
    textEn: "Loved the evening slots after work in Riyadh. My teeth brightened 5 shades in one Philips Zoom session with zero sensitivity.",
    textAr: "أحببت توفر المواعيد المسائية بعد الدوام. تفتيح ٥ درجات في جلسة واحدة بدون حساسية.",
  },
  {
    id: "r4",
    author: "Fahad Al-Mutairi",
    treatmentEn: "Invisalign & Braces",
    treatmentAr: "تقويم الأسنان",
    rating: 5,
    dateEn: "1 month ago",
    dateAr: "منذ شهر",
    textEn: "Seeing the 3D simulation of my teeth before starting Invisalign gave me total confidence. Highly recommended in Riyadh.",
    textAr: "رؤية المحاكاة ثلاثية الأبعاد قبل بدء التقويم الشفاف أعطتني ثقة كبيرة. أنصح بهم بشدة.",
  },
  {
    id: "r5",
    author: "Omar Al-Ghamdi",
    treatmentEn: "Root Canal",
    treatmentAr: "علاج العصب",
    rating: 5,
    dateEn: "5 days ago",
    dateAr: "منذ ٥ أيام",
    textEn: "Came in with severe toothache and got an emergency same-day slot. Single-visit root canal was completely painless.",
    textAr: "حضرت بألم شديد وحصلت على موعد طارئ في نفس اليوم. علاج العصب في جلسة واحدة وبدون ألم.",
  },
  {
    id: "r6",
    author: "Lama Al-Shammari",
    treatmentEn: "Pediatric Care",
    treatmentAr: "طب أسنان الأطفال",
    rating: 5,
    dateEn: "2 months ago",
    dateAr: "منذ شهرين",
    textEn: "My 7-year-old son actually looks forward to his 6-month checkup now! Very gentle and patient team.",
    textAr: "طفلي أصبح متحمساً لفحصه الدوري كل ٦ أشهر! فريق لطيف جداً وصبور مع الأطفال.",
  },
];

export function ReviewsPageClient({
  clinic,
  locale,
}: {
  clinic: ClinicPreset;
  locale: "en" | "ar";
}) {
  const isAr = locale === "ar";
  const [reviews, setReviews] = useState<ReviewItem[]>(INITIAL_REVIEWS);
  const [filter, setFilter] = useState<string>("all");
  const [showForm, setShowForm] = useState(false);
  const [author, setAuthor] = useState("");
  const [treatment, setTreatment] = useState(clinic.services[0].title.en);
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);

  const filtered =
    filter === "all"
      ? reviews
      : reviews.filter((r) => r.treatmentEn === filter);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;
    const svc = clinic.services.find((s) => s.title.en === treatment) ?? clinic.services[0];
    setReviews((prev) => [
      {
        id: `r-${Date.now()}`,
        author: author.trim(),
        treatmentEn: svc.title.en,
        treatmentAr: svc.title.ar,
        rating,
        dateEn: "Just now",
        dateAr: "الآن",
        textEn: comment.trim(),
        textAr: comment.trim(),
      },
      ...prev,
    ]);
    setAuthor("");
    setComment("");
    setShowForm(false);
  };

  return (
    <PublicPageShell clinic={clinic} locale={locale}>
      {({ openBooking }) => (
        <section className="bg-[#F8FAFC] py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Summary Banner */}
            <div className="grid grid-cols-1 items-center gap-8 rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-card lg:grid-cols-12 lg:p-8">
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] px-3 py-1 text-xs font-semibold text-[#B45309]">
                  <Star className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                  {isAr ? "تقييمات مرضى الرياض الموثقة" : "Verified Riyadh Patient Reviews"}
                </span>
                <h1 className="mt-3 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
                  {isAr ? "آراء وتقييمات مرضانا" : "Customer Reviews"}
                </h1>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="tabular-nums font-display text-5xl font-bold text-[#0F172A]">
                    {clinic.googleRating.toFixed(1)}
                  </span>
                  <div>
                    <div className="flex gap-1 text-[#F59E0B]">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="h-5 w-5 fill-[#F59E0B]" />
                      ))}
                    </div>
                    <p className="mt-1 text-xs text-[#64748B]">
                      {isAr
                        ? `بناءً على ${clinic.reviewCount}+ تقييم على خرائط قوقل`
                        : `Based on ${clinic.reviewCount}+ verified Google reviews`}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 lg:col-span-4">
                {[
                  { stars: 5, pct: 92 },
                  { stars: 4, pct: 6 },
                  { stars: 3, pct: 2 },
                ].map((bar) => (
                  <div key={bar.stars} className="flex items-center gap-2 text-xs">
                    <span className="tabular-nums w-8 font-semibold text-[#475569]">
                      {bar.stars} ★
                    </span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#F1F5F9]">
                      <div
                        className="h-full rounded-full bg-[#F59E0B]"
                        style={{ width: `${bar.pct}%` }}
                      />
                    </div>
                    <span className="tabular-nums w-8 text-end text-[#64748B]">
                      {bar.pct}%
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2.5 lg:col-span-3">
                <button
                  type="button"
                  onClick={() => openBooking()}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#00685F] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0D9488]"
                >
                  <Calendar className="h-4 w-4" />
                  {isAr ? "احجز موعدك الآن" : "Book Appointment"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm((v) => !v)}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] hover:border-[#0D9488]"
                >
                  <MessageSquarePlus className="h-4 w-4 text-[#0D9488]" />
                  {isAr ? "أضف تقييمك" : "Write a Review"}
                </button>
              </div>
            </div>

            {/* Optional Add Review Form */}
            {showForm && (
              <form
                onSubmit={handleAddReview}
                className="mt-6 rounded-xl border border-[#0D9488]/40 bg-white p-6 shadow-card space-y-4"
              >
                <h3 className="font-display text-base font-bold text-[#0F172A]">
                  {isAr ? "شاركنا تجربتك في العيادة" : "Share Your Experience"}
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <input
                    required
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder={isAr ? "اسمك" : "Your Name"}
                    className="rounded-md border border-[#CBD5E1] px-3 py-2 text-sm"
                  />
                  <select
                    value={treatment}
                    onChange={(e) => setTreatment(e.target.value)}
                    className="rounded-md border border-[#CBD5E1] px-3 py-2 text-sm"
                  >
                    {clinic.services.map((s) => (
                      <option key={s.id} value={s.title.en}>
                        {isAr ? s.title.ar : s.title.en}
                      </option>
                    ))}
                  </select>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="rounded-md border border-[#CBD5E1] px-3 py-2 text-sm"
                  >
                    <option value={5}>5 Stars ★★★★★</option>
                    <option value={4}>4 Stars ★★★★</option>
                  </select>
                </div>
                <textarea
                  required
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder={isAr ? "اكتب رأيك هنا..." : "Write your review..."}
                  className="w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-sm"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="rounded-md border border-[#CBD5E1] px-4 py-2 text-xs font-semibold"
                  >
                    {isAr ? "إلغاء" : "Cancel"}
                  </button>
                  <button
                    type="submit"
                    className="rounded-md bg-[#00685F] px-5 py-2 text-xs font-semibold text-white"
                  >
                    {isAr ? "نشر التقييم" : "Submit Review"}
                  </button>
                </div>
              </form>
            )}

            {/* Treatment Filter Pills */}
            <div className="mt-8 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setFilter("all")}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  filter === "all"
                    ? "bg-[#00685F] text-white"
                    : "border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#0D9488]"
                }`}
              >
                {isAr ? "جميع العلاجات" : "All Treatments"}
              </button>
              {clinic.services.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setFilter(s.title.en)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    filter === s.title.en
                      ? "bg-[#00685F] text-white"
                      : "border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#0D9488]"
                  }`}
                >
                  {isAr ? s.title.ar : s.title.en}
                </button>
              ))}
            </div>

            {/* Reviews Grid */}
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((rev) => (
                <div
                  key={rev.id}
                  className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-white p-6 shadow-card"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-0.5 text-[#F59E0B]">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-[#F59E0B]" />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F4F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#00685F]">
                        <CheckCircle2 className="h-3 w-3" />
                        {isAr ? rev.treatmentAr : rev.treatmentEn}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[#1E293B]">
                      &ldquo;{isAr ? rev.textAr : rev.textEn}&rdquo;
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#F1F5F9] pt-3 text-xs">
                    <span className="font-bold text-[#0F172A]">{rev.author}</span>
                    <span className="text-[#64748B]">
                      {isAr ? rev.dateAr : rev.dateEn}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </PublicPageShell>
  );
}
