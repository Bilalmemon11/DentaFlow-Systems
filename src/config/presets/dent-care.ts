import type { ClinicPreset } from "../types";

export const dentCarePreset: ClinicPreset = {
  id: "22222222-2222-4222-8222-222222222222",
  slug: "dent-care",
  name: {
    en: "Dent Care Clinic",
    ar: "مجمع عيادات دنت كير لطب الأسنان",
  },
  shortName: {
    en: "Dent Care",
    ar: "دنت كير",
  },
  tagline: {
    en: "Multi-Chair Specialist Dental Center in Al Olaya — Book in 30 Seconds",
    ar: "مجمع عيادات متخصص في حي العليا، الرياض — احجز موعدك في ٣٠ ثانية",
  },
  district: {
    en: "Al Olaya, Riyadh",
    ar: "حي العليا، الرياض",
  },
  address: {
    en: "Olaya Street, near Kingdom Centre, Al Olaya, Riyadh 12214",
    ar: "شارع العليا العام، بالقرب من برج المملكة، حي العليا، الرياض ١٢٢١٤",
  },
  phone: "+966 11 293 4400",
  whatsapp: "+966552345678",
  email: "info@dentcare-riyadh.sa",
  googleRating: 4.9,
  reviewCount: 685,
  primaryColor: "#00685F",
  accentColor: "#0D9488",
  logoText: "Dent Care",
  heroImageUrl:
    "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&q=85",
  workingHours: {
    en: "Sat – Thu: 9:30 AM – 10:30 PM",
    ar: "السبت – الخميس: ٩:٣٠ صباحاً – ١٠:٣٠ مساءً",
  },
  workingHoursRange: {
    startHour: 9,
    endHour: 22,
  },
  mapQuery: "Al Olaya, Riyadh, Saudi Arabia",
  socialLinks: {
    instagram: "https://instagram.com/dentcare.riyadh",
    twitter: "https://x.com/dentcare_sa",
    whatsapp: "https://wa.me/966552345678",
    snapchat: "https://snapchat.com/add/dentcare.sa",
  },
  acceptedInsurance: ["Bupa Arabia", "Tawuniya", "Medgulf"],
  doctors: [
    {
      id: "22222222-aaaa-4222-8222-000000000001",
      name: {
        en: "Dr. Khalid Al-Otaibi",
        ar: "د. خالد العتيبي",
      },
      specialty: {
        en: "Restorative & Implant Consultant",
        ar: "استشاري التركيبات وزراعة الأسنان",
      },
      credentials: "BDS, American Board Prosthodontics",
      experienceYears: 16,
      avatarUrl:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80",
      workingDays: [0, 1, 2, 3, 4, 6],
      languages: ["Arabic", "English"],
    },
    {
      id: "22222222-aaaa-4222-8222-000000000002",
      name: {
        en: "Dr. Sara Al-Ghamdi",
        ar: "د. سارة الغامدي",
      },
      specialty: {
        en: "Veneers & Smile Design Specialist",
        ar: "أخصائية العدسات وتصميم الابتسامة",
      },
      credentials: "BDS, MSc Esthetic Dentistry",
      experienceYears: 11,
      avatarUrl:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
      workingDays: [0, 1, 2, 3, 4, 6],
      languages: ["Arabic", "English"],
    },
    {
      id: "22222222-aaaa-4222-8222-000000000003",
      name: {
        en: "Dr. Omar Al-Zahrani",
        ar: "د. عمر الزهراني",
      },
      specialty: {
        en: "Endodontics & Laser Specialist",
        ar: "أخصائي علاج الجذور والليزر",
      },
      credentials: "BDS, Saudi Board Endodontics",
      experienceYears: 8,
      avatarUrl:
        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80",
      workingDays: [0, 1, 2, 3, 4],
      languages: ["Arabic", "English"],
    },
  ],
  services: [
    {
      id: "22222222-bbbb-4222-8222-000000000001",
      slug: "dental-implants",
      title: { en: "Dental Implants", ar: "زراعة الأسنان" },
      description: {
        en: "Immediate-load implants with digital intraoral scanning and zero-pain protocol.",
        ar: "زراعة فورية بالمسح الرقمي بدون ألم مع أعلى معايير التعقيم.",
      },
      icon: "implant",
      durationMins: 60,
      priceFromSar: 3800,
      recallMonths: 6,
    },
    {
      id: "22222222-bbbb-4222-8222-000000000002",
      slug: "hollywood-smile",
      title: { en: "Hollywood Smile", ar: "ابتسامة هوليوود" },
      description: {
        en: "Custom 3D digital smile design with ultra-translucent porcelain veneers.",
        ar: "تصميم ابتسامة رقمي ثلاثي الأبعاد بعدسات خزفية طبيعية.",
      },
      icon: "smile",
      durationMins: 45,
      priceFromSar: 1050,
      recallMonths: 6,
    },
    {
      id: "22222222-bbbb-4222-8222-000000000003",
      slug: "orthodontics",
      title: { en: "Invisalign & Braces", ar: "تقويم الأسنان" },
      description: {
        en: "Certified Invisalign Diamond provider in Al Olaya for adults and teens.",
        ar: "مركز معتمد لتقويم الإنفزلاين الشفاف للكبار واليافعين في العليا.",
      },
      icon: "aligner",
      durationMins: 45,
      priceFromSar: 4800,
      recallMonths: 6,
    },
    {
      id: "22222222-bbbb-4222-8222-000000000004",
      slug: "root-canal",
      title: { en: "Root Canal", ar: "علاج العصب" },
      description: {
        en: "Precision rotary endodontics with painless digital anesthesia.",
        ar: "علاج عصب دقيق بتقنية التخدير الرقمي بدون ألم.",
      },
      icon: "root-canal",
      durationMins: 45,
      priceFromSar: 700,
      recallMonths: 6,
    },
    {
      id: "22222222-bbbb-4222-8222-000000000005",
      slug: "teeth-whitening",
      title: { en: "Laser Whitening", ar: "تبييض الأسنان بالليزر" },
      description: {
        en: "In-clinic Philips Zoom whitening plus take-home maintenance trays.",
        ar: "تبييض فيليبس زوم بالعيادة مع قوالب عناية منزلية.",
      },
      icon: "whitening",
      durationMins: 45,
      priceFromSar: 800,
      recallMonths: 6,
    },
    {
      id: "22222222-bbbb-4222-8222-000000000006",
      slug: "pediatric-dentistry",
      title: { en: "Pediatric Care", ar: "طب أسنان الأطفال" },
      description: {
        en: "Dedicated kids suite with gentle hygiene, sealants, and cavity prevention.",
        ar: "عيادة مخصصة للأطفال للفحص الوقائي وحماية الأسنان.",
      },
      icon: "pediatric",
      durationMins: 30,
      priceFromSar: 280,
      recallMonths: 6,
    },
  ],
};
