import type { ClinicPreset } from "../types";

export const alphaClinicPreset: ClinicPreset = {
  id: "11111111-1111-4111-8111-111111111111",
  slug: "alpha-clinic",
  name: {
    en: "Alpha Dental Clinic",
    ar: "عيادة ألفا لطب الأسنان",
  },
  shortName: {
    en: "Alpha Clinic",
    ar: "عيادة ألفا",
  },
  tagline: {
    en: "Modern Dental Care in Al Muruj, Riyadh — Book in 30 Seconds",
    ar: "رعاية أسنان حديثة في حي المروج، الرياض — احجز خلال ٣٠ ثانية",
  },
  district: {
    en: "Al Muruj, Riyadh",
    ar: "حي المروج، الرياض",
  },
  address: {
    en: "King Abdulaziz Rd, Al Muruj District, Riyadh 12281",
    ar: "طريق الملك عبدالعزيز، حي المروج، الرياض ١٢٢٨١",
  },
  phone: "+966 11 456 7890",
  whatsapp: "+966501234567",
  email: "care@alphadental.sa",
  googleRating: 4.8,
  reviewCount: 412,
  primaryColor: "#00685F",
  accentColor: "#0D9488",
  logoText: "Alpha Dental",
  heroImageUrl:
    "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",
  workingHours: {
    en: "Sat – Thu: 9:00 AM – 10:00 PM",
    ar: "السبت – الخميس: ٩:٠٠ صباحاً – ١٠:٠٠ مساءً",
  },
  workingHoursRange: {
    startHour: 9,
    endHour: 22,
  },
  mapQuery: "Al Muruj, Riyadh, Saudi Arabia",
  socialLinks: {
    instagram: "https://instagram.com/alphadental.riyadh",
    twitter: "https://x.com/alphadental_sa",
    whatsapp: "https://wa.me/966501234567",
    snapchat: "https://snapchat.com/add/alphadental.sa",
  },
  acceptedInsurance: ["Bupa Arabia", "Tawuniya", "Medgulf"],
  doctors: [
    {
      id: "11111111-aaaa-4111-8111-000000000001",
      name: {
        en: "Dr. Tariq Al-Mansoor",
        ar: "د. طارق المنصور",
      },
      specialty: {
        en: "Consultant Implantologist & Prosthodontics",
        ar: "استشاري زراعة وتجميل الأسنان",
      },
      credentials: "BDS, PhD (King Saud University)",
      experienceYears: 14,
      avatarUrl:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80",
      workingDays: [0, 1, 2, 3, 4, 6],
      languages: ["Arabic", "English"],
    },
    {
      id: "11111111-aaaa-4111-8111-000000000002",
      name: {
        en: "Dr. Noura Al-Saud",
        ar: "د. نورة آل سعود",
      },
      specialty: {
        en: "Cosmetic Dentistry & Hollywood Smile",
        ar: "أخصائية تجميل الأسنان وابتسامة هوليوود",
      },
      credentials: "BDS, MSc Aesthetic Dentistry",
      experienceYears: 10,
      avatarUrl:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
      workingDays: [0, 1, 2, 3, 4, 6],
      languages: ["Arabic", "English"],
    },
    {
      id: "11111111-aaaa-4111-8111-000000000003",
      name: {
        en: "Dr. Faisal Al-Harbi",
        ar: "د. فيصل الحربي",
      },
      specialty: {
        en: "Orthodontics & Invisalign Specialist",
        ar: "أخصائي تقويم الأسنان والإنفزلاين",
      },
      credentials: "BDS, Saudi Board Orthodontics",
      experienceYears: 9,
      avatarUrl:
        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80",
      workingDays: [0, 1, 2, 3, 4],
      languages: ["Arabic", "English"],
    },
  ],
  services: [
    {
      id: "11111111-bbbb-4111-8111-000000000001",
      slug: "dental-implants",
      title: { en: "Dental Implants", ar: "زراعة الأسنان" },
      description: {
        en: "Swiss titanium implants with 3D CBCT digital guided placement and lifetime warranty.",
        ar: "زراعة أسنان سويسرية بتقنية التوجيه الرقمي ثلاثي الأبعاد مع ضمان مدى الحياة.",
      },
      icon: "implant",
      durationMins: 60,
      priceFromSar: 3500,
      recallMonths: 6,
    },
    {
      id: "11111111-bbbb-4111-8111-000000000002",
      slug: "hollywood-smile",
      title: { en: "Hollywood Smile", ar: "ابتسامة هوليوود" },
      description: {
        en: "Ultra-thin German E-max porcelain veneers crafted for natural Riyadh smiles.",
        ar: "عدسات إيماكس الألمانية فائقة الرقة لابتسامة طبيعية ومشرقة.",
      },
      icon: "smile",
      durationMins: 45,
      priceFromSar: 950,
      recallMonths: 6,
    },
    {
      id: "11111111-bbbb-4111-8111-000000000003",
      slug: "orthodontics",
      title: { en: "Invisalign & Braces", ar: "تقويم الأسنان" },
      description: {
        en: "Clear aligners and ceramic braces with digital 3D smile simulation before you start.",
        ar: "تقويم شفاف ومعدني مع محاكاة ثلاثية الأبعاد لنتيجة ابتسامتك قبل البدء.",
      },
      icon: "aligner",
      durationMins: 45,
      priceFromSar: 4500,
      recallMonths: 6,
    },
    {
      id: "11111111-bbbb-4111-8111-000000000004",
      slug: "root-canal",
      title: { en: "Root Canal", ar: "علاج العصب" },
      description: {
        en: "Single-visit pain-free microscopic endodontic therapy with digital apex locator.",
        ar: "علاج جذور بدون ألم في جلسة واحدة باستخدام الميكروسكوب الطبي الدقيق.",
      },
      icon: "root-canal",
      durationMins: 45,
      priceFromSar: 650,
      recallMonths: 6,
    },
    {
      id: "11111111-bbbb-4111-8111-000000000005",
      slug: "teeth-whitening",
      title: { en: "Laser Whitening", ar: "تبييض الأسنان بالليزر" },
      description: {
        en: "Philips Zoom laser whitening up to 6 shades brighter in one 45-minute session.",
        ar: "تبييض فيليبس زوم بالليزر لتفتيح حتى ٦ درجات في جلسة واحدة.",
      },
      icon: "whitening",
      durationMins: 45,
      priceFromSar: 750,
      recallMonths: 6,
    },
    {
      id: "11111111-bbbb-4111-8111-000000000006",
      slug: "pediatric-dentistry",
      title: { en: "Pediatric Care", ar: "طب أسنان الأطفال" },
      description: {
        en: "Gentle, anxiety-free preventive checkups, fluoride varnish, and sealants for kids.",
        ar: "رعاية لطيفة وخالية من التوتر للأطفال تشمل الفحص الوقائي والفلورايد.",
      },
      icon: "pediatric",
      durationMins: 30,
      priceFromSar: 250,
      recallMonths: 6,
    },
  ],
};
