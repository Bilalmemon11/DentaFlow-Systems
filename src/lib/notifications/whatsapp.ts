import type { ClinicPreset } from "@/config/types";

export function buildWhatsAppLink(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildBookingConfirmationMessage(params: {
  clinic: ClinicPreset;
  patientName: string;
  serviceTitle: string;
  doctorName: string;
  date: string;
  time: string;
  bookingRef: string;
  lang: "en" | "ar";
}): string {
  if (params.lang === "ar") {
    return `مرحباً ${params.patientName}، تم تأكيد موعدك في ${params.clinic.name.ar} (${params.clinic.district.ar}) ✅\n• الخدمة: ${params.serviceTitle}\n• الطبيب: ${params.doctorName}\n• التاريخ: ${params.date} الساعة ${params.time}\n• رقم الحجز: ${params.bookingRef}\nننتظر زيارتكم بكل سرور!`;
  }
  return `Hello ${params.patientName}, your appointment at ${params.clinic.name.en} (${params.clinic.district.en}) is confirmed ✅\n• Treatment: ${params.serviceTitle}\n• Doctor: ${params.doctorName}\n• Date & Time: ${params.date} at ${params.time}\n• Booking Ref: ${params.bookingRef}\nWe look forward to welcoming you!`;
}

export function buildReminderMessage(params: {
  clinic: ClinicPreset;
  patientName: string;
  date: string;
  time: string;
  type: "24h" | "2h";
  lang: "en" | "ar";
}): string {
  if (params.lang === "ar") {
    const windowText = params.type === "24h" ? "غداً" : "بعد ساعتين";
    return `تذكير من ${params.clinic.name.ar}: أهلاً ${params.patientName}، نذكرك بموعدك ${windowText} (${params.date}) الساعة ${params.time}. للرد أو إعادة الجدولة تواصل معنا هنا.`;
  }
  const windowText = params.type === "24h" ? "tomorrow" : "in 2 hours";
  return `Reminder from ${params.clinic.name.en}: Hi ${params.patientName}, your dental appointment is ${windowText} (${params.date}) at ${params.time}. Reply here if you need to reschedule.`;
}

export function buildSixMonthRecallMessage(params: {
  clinic: ClinicPreset;
  patientName: string;
  lastVisitDate: string | null;
  lang: "en" | "ar";
}): string {
  if (params.lang === "ar") {
    return `أهلاً ${params.patientName} 🌿 حان موعد الفحص الدوري والتنظيف كل ٦ أشهر في ${params.clinic.name.ar}! مرّ أكثر من ٦ أشهر على آخر زيارة لك${params.lastVisitDate ? ` (${params.lastVisitDate})` : ""}. احجز موعدك الآن خلال ٣٠ ثانية للحفاظ على صحة ابتسامتك.`;
  }
  return `Hi ${params.patientName} 🌿 It's time for your 6-month dental hygiene & checkup at ${params.clinic.name.en}! It has been over 6 months since your last visit${params.lastVisitDate ? ` (${params.lastVisitDate})` : ""}. Book your quick 30-minute slot today!`;
}
