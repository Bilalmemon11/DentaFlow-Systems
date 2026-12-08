export type ClinicSlug = "alpha-clinic" | "dent-care" | "riyadh-specialized";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface DoctorPreset {
  id: string;
  name: LocalizedText;
  specialty: LocalizedText;
  credentials: string;
  experienceYears: number;
  avatarUrl: string;
  workingDays: number[]; // 0 = Sun ... 6 = Sat (Saudi workweek: Sun-Thu + Sat)
  languages: string[];
}

export interface ServicePreset {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  icon: "implant" | "smile" | "aligner" | "root-canal" | "whitening" | "pediatric";
  durationMins: number;
  priceFromSar: number;
  recallMonths: number;
}

export interface ClinicPreset {
  id: string;
  slug: ClinicSlug;
  name: LocalizedText;
  shortName: LocalizedText;
  tagline: LocalizedText;
  district: LocalizedText;
  address: LocalizedText;
  phone: string;
  whatsapp: string;
  email: string;
  googleRating: number;
  reviewCount: number;
  primaryColor: string;
  accentColor: string;
  logoText: string;
  heroImageUrl: string;
  workingHours: LocalizedText;
  workingHoursRange: {
    startHour: number;
    endHour: number;
  };
  mapQuery: string;
  socialLinks: {
    instagram: string;
    twitter: string;
    whatsapp: string;
    snapchat?: string;
  };
  acceptedInsurance: string[];
  doctors: DoctorPreset[];
  services: ServicePreset[];
}
