"use client";

import { useEffect, useState } from "react";
import { ImagePlus, Trash2, Upload, X, ZoomIn } from "lucide-react";
import type { ClinicPreset } from "@/config/types";
import { PublicPageShell } from "./PublicPageShell";

interface GalleryImage {
  id: string;
  url: string;
  titleEn: string;
  titleAr: string;
  category: "interior" | "technology" | "smiles";
  custom?: boolean;
}

const DEFAULT_GALLERY: GalleryImage[] = [
  {
    id: "g1",
    url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80",
    titleEn: "VIP Treatment Suite — Al Muruj",
    titleAr: "غرفة العلاج الحديثة",
    category: "interior",
  },
  {
    id: "g2",
    url: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=900&q=80",
    titleEn: "Digital 3D CBCT & Intraoral Scanner",
    titleAr: "جهاز المسح الرقمي ثلاثي الأبعاد",
    category: "technology",
  },
  {
    id: "g3",
    url: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80",
    titleEn: "Natural E-max Veneers Smile Design",
    titleAr: "نتيجة تصميم الابتسامة وعدسات إيماكس",
    category: "smiles",
  },
  {
    id: "g4",
    url: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&w=900&q=80",
    titleEn: "Sterilization & Surgical Prep Room",
    titleAr: "وحدة التعقيم والتجهيز الجراحي",
    category: "technology",
  },
  {
    id: "g5",
    url: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80",
    titleEn: "Riyadh Clinic Reception Lounge",
    titleAr: "صالة استقبال المرضى",
    category: "interior",
  },
  {
    id: "g6",
    url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80",
    titleEn: "Laser Whitening & Hygiene Suite",
    titleAr: "جناح تبييض الأسنان بالليزر",
    category: "smiles",
  },
];

export function GalleryPageClient({
  clinic,
  locale,
}: {
  clinic: ClinicPreset;
  locale: "en" | "ar";
}) {
  const isAr = locale === "ar";
  const storageKey = `dentaflow_gallery_${clinic.slug}`;

  const [images, setImages] = useState<GalleryImage[]>(DEFAULT_GALLERY);
  const [category, setCategory] = useState<"all" | GalleryImage["category"]>("all");
  const [lightboxImg, setLightboxImg] = useState<GalleryImage | null>(null);
  const [addOpen, setAddOpen] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState<GalleryImage["category"]>("interior");
  const [newUrl, setNewUrl] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const customImgs: GalleryImage[] = JSON.parse(saved);
        setImages([...customImgs, ...DEFAULT_GALLERY]);
      } else {
        setImages(DEFAULT_GALLERY);
      }
    } catch {
      setImages(DEFAULT_GALLERY);
    }
  }, [storageKey]);

  const persistCustom = (all: GalleryImage[]) => {
    const customOnly = all.filter((i) => i.custom);
    localStorage.setItem(storageKey, JSON.stringify(customOnly));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setNewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddImage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUrl.trim()) return;
    const item: GalleryImage = {
      id: `custom-${Date.now()}`,
      url: newUrl.trim(),
      titleEn: newTitle.trim() || "Clinic Photo",
      titleAr: newTitle.trim() || "صورة من العيادة",
      category: newCategory,
      custom: true,
    };
    const next = [item, ...images];
    setImages(next);
    persistCustom(next);
    setNewTitle("");
    setNewUrl("");
    setAddOpen(false);
  };

  const handleDeleteCustom = (id: string) => {
    const next = images.filter((i) => i.id !== id);
    setImages(next);
    persistCustom(next);
  };

  const filtered =
    category === "all" ? images : images.filter((i) => i.category === category);

  const categories: { key: "all" | GalleryImage["category"]; en: string; ar: string }[] = [
    { key: "all", en: "All Photos", ar: "كل الصور" },
    { key: "interior", en: "Clinic Interior", ar: "مرافق العيادة" },
    { key: "technology", en: "Dental Tech", ar: "التقنيات الرقمية" },
    { key: "smiles", en: "Smile Results", ar: "نتائج الابتسامة" },
  ];

  return (
    <PublicPageShell clinic={clinic} locale={locale}>
      {() => (
        <section className="bg-[#F8FAFC] py-12 lg:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F4F0] px-3 py-1 text-xs font-semibold text-[#00685F]">
                  {isAr ? clinic.name.ar : clinic.name.en}
                </span>
                <h1 className="mt-3 font-display text-headline-lg-mobile font-bold text-[#0F172A] sm:text-headline-lg">
                  {isAr ? "معرض صور العيادة والابتسامات" : "Clinic & Smile Gallery"}
                </h1>
                <p className="mt-2 text-body-md text-[#475569]">
                  {isAr
                    ? "جولة داخل عيادتنا وأحدث التجهيزات الطبية — يمكنك إضافة صور العيادة بسهولة."
                    : "Explore our Riyadh clinic suites, 3D dental technology, and real smile transformations."}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setAddOpen(true)}
                className="inline-flex items-center gap-2 rounded-md bg-[#00685F] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0D9488]"
              >
                <ImagePlus className="h-4 w-4" />
                <span>{isAr ? "إضافة صورة للعيادة" : "Add Clinic Image"}</span>
              </button>
            </div>

            {/* Category Filters */}
            <div className="mt-8 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setCategory(cat.key)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    category === cat.key
                      ? "bg-[#00685F] text-white"
                      : "border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#0D9488]"
                  }`}
                >
                  {isAr ? cat.ar : cat.en}
                </button>
              ))}
            </div>

            {/* Gallery Grid */}
            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((img) => (
                <div
                  key={img.id}
                  className="group relative overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-card"
                >
                  <div className="relative h-64 w-full overflow-hidden bg-[#F1F5F9]">
                    <img
                      src={img.url}
                      alt={isAr ? img.titleAr : img.titleEn}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 flex items-center justify-center gap-2 bg-[#0F172A]/40 opacity-0 transition group-hover:opacity-100">
                      <button
                        type="button"
                        onClick={() => setLightboxImg(img)}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0F172A] shadow-md hover:bg-[#E6F4F0]"
                      >
                        <ZoomIn className="h-4 w-4" />
                      </button>
                      {img.custom && (
                        <button
                          type="button"
                          onClick={() => handleDeleteCustom(img.id)}
                          className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#BA1A1A] shadow-md hover:bg-[#FEF2F2]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-4">
                    <p className="text-sm font-semibold text-[#0F172A]">
                      {isAr ? img.titleAr : img.titleEn}
                    </p>
                    <span className="rounded-full bg-[#F1F5F9] px-2.5 py-0.5 text-[11px] font-semibold capitalize text-[#475569]">
                      {img.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add Clinic Image Modal */}
          {addOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4 backdrop-blur-sm">
              <div className="w-full max-w-md rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-floating">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                  <h3 className="font-display text-base font-bold text-[#0F172A]">
                    {isAr ? "إضافة صورة جديدة للمعرض" : "Add Clinic Photo"}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setAddOpen(false)}
                    className="rounded-md p-1 text-[#64748B] hover:bg-[#F1F5F9]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <form onSubmit={handleAddImage} className="mt-4 space-y-4 text-sm">
                  <div>
                    <label className="block text-xs font-semibold text-[#475569]">
                      {isAr ? "عنوان الصورة" : "Photo Caption"}
                    </label>
                    <input
                      required
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder={isAr ? "مثال: عيادة الأسنان الجديدة" : "e.g. New Implant Suite"}
                      className="mt-1 w-full rounded-md border border-[#CBD5E1] px-3 py-2"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#475569]">
                      {isAr ? "القسم" : "Category"}
                    </label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as GalleryImage["category"])}
                      className="mt-1 w-full rounded-md border border-[#CBD5E1] px-3 py-2"
                    >
                      <option value="interior">{isAr ? "مرافق العيادة" : "Clinic Interior"}</option>
                      <option value="technology">{isAr ? "التقنيات الرقمية" : "Dental Tech"}</option>
                      <option value="smiles">{isAr ? "نتائج الابتسامة" : "Smile Results"}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#475569]">
                      {isAr ? "رفع ملف صورة من جهازك" : "Upload Image File"}
                    </label>
                    <label className="mt-1 flex cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-[#0D9488] bg-[#F0FDFA] py-3 text-xs font-semibold text-[#00685F] hover:bg-[#E6F4F0]">
                      <Upload className="h-4 w-4" />
                      <span>{isAr ? "اختر صورة (PNG / JPG)" : "Choose Image (PNG / JPG)"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#475569]">
                      {isAr ? "أو الصق رابط الصورة (URL)" : "Or Paste Image URL"}
                    </label>
                    <input
                      value={newUrl}
                      onChange={(e) => setNewUrl(e.target.value)}
                      placeholder="https://..."
                      dir="ltr"
                      className="mt-1 w-full rounded-md border border-[#CBD5E1] px-3 py-2 text-xs"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setAddOpen(false)}
                      className="rounded-md border border-[#CBD5E1] px-4 py-2 text-xs font-semibold"
                    >
                      {isAr ? "إلغاء" : "Cancel"}
                    </button>
                    <button
                      type="submit"
                      disabled={!newUrl.trim()}
                      className="rounded-md bg-[#00685F] px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"
                    >
                      {isAr ? "حفظ في المعرض" : "Add to Gallery"}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Lightbox Modal */}
          {lightboxImg && (
            <div
              onClick={() => setLightboxImg(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/80 p-4 backdrop-blur-sm"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-3xl overflow-hidden rounded-xl bg-white shadow-floating"
              >
                <button
                  type="button"
                  onClick={() => setLightboxImg(null)}
                  className="absolute top-3 end-3 rounded-full bg-white/90 p-2 text-[#0F172A] shadow"
                >
                  <X className="h-4 w-4" />
                </button>
                <img
                  src={lightboxImg.url}
                  alt={isAr ? lightboxImg.titleAr : lightboxImg.titleEn}
                  className="max-h-[75vh] w-full object-contain bg-[#0F172A]"
                />
                <div className="p-4 text-center font-display text-sm font-bold text-[#0F172A]">
                  {isAr ? lightboxImg.titleAr : lightboxImg.titleEn}
                </div>
              </div>
            </div>
          )}
        </section>
      )}
    </PublicPageShell>
  );
}
