import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Validates and normalizes Saudi mobile numbers (+966 5X XXX XXXX).
 * Accepts: "501234567", "0501234567", "+966501234567", "966501234567"
 * Returns normalized "+966501234567" or null if invalid.
 */
export function normalizeKsaPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  let local = "";

  if (digits.startsWith("966") && digits.length === 12) {
    local = digits.slice(3);
  } else if (digits.startsWith("05") && digits.length === 10) {
    local = digits.slice(1);
  } else if (digits.startsWith("5") && digits.length === 9) {
    local = digits;
  } else {
    return null;
  }

  if (!/^5\d{8}$/.test(local)) {
    return null;
  }

  return `+966${local}`;
}

export function formatKsaPhoneDisplay(phone: string): string {
  const normalized = normalizeKsaPhone(phone);
  if (!normalized) return phone;
  const local = normalized.slice(4); // 9 digits starting with 5
  return `+966 ${local.slice(0, 2)} ${local.slice(2, 5)} ${local.slice(5)}`;
}

export function formatSar(amount: number, locale: "en" | "ar" = "en"): string {
  const formatted = new Intl.NumberFormat("en-US").format(amount);
  return locale === "ar" ? `${formatted} ر.س` : `SAR ${formatted}`;
}

export function generateBookingRef(clinicSlug: string): string {
  const prefix =
    clinicSlug === "dent-care"
      ? "DC"
      : clinicSlug === "riyadh-specialized"
      ? "RS"
      : "AC";
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `DF-${prefix}-${rand}`;
}

export function getNext7Days(): { date: string; dayNameEn: string; dayNameAr: string; dayNum: string; monthEn: string; monthAr: string }[] {
  const days: { date: string; dayNameEn: string; dayNameAr: string; dayNum: string; monthEn: string; monthAr: string }[] = [];
  const base = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const iso = d.toISOString().split("T")[0];
    days.push({
      date: iso,
      dayNameEn: i === 0 ? "Today" : d.toLocaleDateString("en-US", { weekday: "short" }),
      dayNameAr: i === 0 ? "اليوم" : d.toLocaleDateString("ar-SA", { weekday: "short" }),
      dayNum: String(d.getDate()),
      monthEn: d.toLocaleDateString("en-US", { month: "short" }),
      monthAr: d.toLocaleDateString("ar-SA", { month: "short" }),
    });
  }
  return days;
}
