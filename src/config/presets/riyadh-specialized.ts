import type { ClinicPreset } from "../types";

export const riyadhSpecializedPreset: ClinicPreset = {
  id: "33333333-3333-4333-8333-333333333333",
  slug: "riyadh-specialized",
  name: {
    en: "Riyadh Specialized Dental Center",
    ar: "مركز طب الأسنان التخصصي بالرياض",
  },
  shortName: {
    en: "Riyadh Specialized",
    ar: "التخصصي للأسنان",
  },
  tagline: {
    en: "Advanced Dental Specialists in Ishbiliyah, Riyadh — Instant AI Booking",
    ar: "نخبة أطباء الأسنان في حي إشبيلية، الرياض — حجز فوري بالذكاء الاصطناعي",
  },
  district: {
    en: "Ishbiliyah, Riyadh",
    ar: "حي إشبيلية، الرياض",
  },
  address: {
    en: "Imam Abdullah Bin Saud Rd, Ishbiliyah, Riyadh 13226",
    ar: "طريق الإمام عبدالله بن سعود، حي إشبيلية، الرياض ١٣٢٢٦",
  },
  phone: "+966 11 248 9900",
  whatsapp: "+966543456789",
  email: "reception@riyadhspecialized.sa",
  googleRating: 4.8,
  reviewCount: 529,
  primaryColor: "#00685F",
  accentColor: "#0D9488",
  logoText: "Riyadh Specialized",
  heroImageUrl:
    "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=85",
  workingHours: {
    en: "Sat – Thu: 10:00 AM – 10:00 PM",
    ar: "السبت – الخميس: ١٠:٠٠ صباحاً – ١٠:٠٠ مساءً",
  },
  workingHoursRange: {
    startHour: 10,
    endHour: 22,
  },
  mapQuery: "Ishbiliyah, Riyadh, Saudi Arabia",
  socialLinks: {
    instagram: "https://instagram.com/riyadhspecialized",
    twitter: "https://x.com/riyadh_dental",
    whatsapp: "https://wa.me/966543456789",
    snapchat: "https://snapchat.com/add/riyadhdental",
  },
  acceptedInsurance: ["Bupa Arabia", "Tawuniya", "Medgulf"],
  doctors: [
    {
      id: "33333333-aaaa-4333-8333-000000000001",
      name: {
        en: "Dr. Abdullah Al-Qahtani",
        ar: "د. عبدالله القحطاني",
      },
      specialty: {
        en: "Oral Surgery & Dental Implants",
        ar: "استشاري جراحة الفم وزراعة الأسنان",
      },
      credentials: "BDS, Fellowship Oral Implantology",
      experienceYears: 15,
      avatarUrl:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80",
      workingDays: [0, 1, 2, 3, 4, 6],
      languages: ["Arabic", "English"],
    },
    {
      id: "33333333-aaaa-4333-8333-000000000002",
      name: {
        en: "Dr. Maha Al-Dosari",
        ar: "د. مها الدوسري",
      },
      specialty: {
        en: "Aesthetic & Restorative Dentistry",
        ar: "أخصائية تجميل وترميم الأسنان",
      },
      credentials: "BDS, MSc Restorative Dentistry",
      experienceYears: 9,
      avatarUrl:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
      workingDays: [0, 1, 2, 3, 4, 6],
      languages: ["Arabic", "English"],
    },
    {
      id: "33333333-aaaa-4333-8333-000000000003",
      name: {
        en: "Dr. Yasser Al-Mutairi",
        ar: "د. ياسر المطيري",
      },
      specialty: {
        en: "Orthodontics & Pediatric Dentistry",
        ar: "أخصائي التقويم وطب أسنان الأطفال",
      },
      credentials: "BDS, Saudi Board Orthodontics",
      experienceYears: 11,
      avatarUrl:
        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80",
      workingDays: [0, 1, 2, 3, 4],
      languages: ["Arabic", "English"],
    },
  ],
  services: [
    {
      id: "33333333-bbbb-4333-8333-000000000001",
      slug: "dental-implants",
      title: { en: "Dental Implants", ar: "زراعة الأسنان" },
      description: {
        en: "Full-arch and single-tooth implants with 3D surgical guide accuracy.",
        ar: "زراعة سن مفرد أو كامل الفك بدقة التوجيه الجراحي ثلاثي الأبعاد.",
      },
      icon: "implant",
      durationMins: 60,
      priceFromSar: 3200,
      recallMonths: 6,
    },
    {
      id: "33333333-bbbb-4333-8333-000000000002",
      slug: "hollywood-smile",
      title: { en: "Hollywood Smile", ar: "ابتسامة هوليوود" },
      description: {
        en: "No-prep Lumineers and E-max veneers tailored for East Riyadh patients.",
        ar: "عدسات لومينيرز وإيماكس بدون برد للأسنان بنتائج طبيعية.",
      },
      icon: "smile",
      durationMins: 45,
      priceFromSar: 900,
      recallMonths: 6,
    },
    {
      id: "33333333-bbbb-4333-8333-000000000003",
      slug: "orthodontics",
      title: { en: "Invisalign & Braces", ar: "تقويم الأسنان" },
      description: {
        en: "Flexible monthly installment plans for clear aligners and Damon braces.",
        ar: "خطط تقسيط ميسرة للتقويم الشفاف والمعدني.",
      },
      icon: "aligner",
      durationMins: 45,
      priceFromSar: 4200,
      recallMonths: 6,
    },
    {
      id: "33333333-bbbb-4333-8333-000000000004",
      slug: "root-canal",
      title: { en: "Root Canal", ar: "علاج العصب" },
      description: {
        en: "Emergency pain relief and microscopic root canal retreatment.",
        ar: "تخفيف الألم الفوري وعلاج الجذور بالميكروسكوب.",
      },
      icon: "root-canal",
      durationMins: 45,
      priceFromSar: 600,
      recallMonths: 6,
    },
    {
      id: "33333333-bbbb-4333-8333-000000000005",
      slug: "teeth-whitening",
      title: { en: "Laser Whitening", ar: "تبييض الأسنان بالليزر" },
      description: {
        en: "Sensitivity-free cold-light laser whitening in 45 minutes.",
        ar: "تبييض بالضوء البارد بدون حساسية خلال ٤٥ دقيقة.",
      },
      icon: "whitening",
      durationMins: 45,
      priceFromSar: 699,
      recallMonths: 6,
    },
    {
      id: "33333333-bbbb-4333-8333-000000000006",
      slug: "pediatric-dentistry",
      title: { en: "Pediatric Care", ar: "طب أسنان الأطفال" },
      description: {
        en: "Friendly pediatric checkups, painless fillings, and 6-month recall care.",
        ar: "فحوصات دورية للأطفال وحشوات لطيفة بدون ألم.",
      },
      icon: "pediatric",
      durationMins: 30,
      priceFromSar: 220,
      recallMonths: 6,
    },
  ],
};
