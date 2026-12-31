import type { AppointmentRecord, ChatLeadRecord, PatientRecord } from "./types";

function daysOffset(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().split("T")[0];
}

const ALPHA_ID = "11111111-1111-4111-8111-111111111111";
const DENT_ID = "22222222-2222-4222-8222-222222222222";
const RIYADH_ID = "33333333-3333-4333-8333-333333333333";

const INITIAL_PATIENTS: PatientRecord[] = [
  { id: "p-01", clinic_id: ALPHA_ID, full_name: "Noura Al-Otaibi", phone_ksa: "+966501112233", preferred_lang: "ar", last_visit_date: daysOffset(-195), next_recall_date: daysOffset(-15), notes: "Bupa Arabia VIP. Completed E-max veneers consultation; due for 6-month hygiene & polish.", created_at: new Date().toISOString() },
  { id: "p-02", clinic_id: ALPHA_ID, full_name: "Abdullah Al-Harbi", phone_ksa: "+966552223344", preferred_lang: "ar", last_visit_date: daysOffset(-182), next_recall_date: daysOffset(-2), notes: "Lower molar implant #36 healing well. Needs 6-month CBCT check.", created_at: new Date().toISOString() },
  { id: "p-03", clinic_id: ALPHA_ID, full_name: "Reem Al-Dosari", phone_ksa: "+966543334455", preferred_lang: "en", last_visit_date: daysOffset(-210), next_recall_date: daysOffset(-30), notes: "Tawuniya Gold. Prefers evening slots after 5 PM.", created_at: new Date().toISOString() },
  { id: "p-04", clinic_id: ALPHA_ID, full_name: "Fahad Al-Mutairi", phone_ksa: "+966504445566", preferred_lang: "ar", last_visit_date: daysOffset(-10), next_recall_date: daysOffset(170), notes: "Booked via AI Chatbot for Invisalign scan.", created_at: new Date().toISOString() },
  { id: "p-05", clinic_id: ALPHA_ID, full_name: "Sara Al-Zahrani", phone_ksa: "+966565556677", preferred_lang: "en", last_visit_date: daysOffset(-190), next_recall_date: daysOffset(-10), notes: "Zoom laser whitening done; overdue for sensitivity & hygiene check.", created_at: new Date().toISOString() },
  { id: "p-06", clinic_id: ALPHA_ID, full_name: "Omar Al-Ghamdi", phone_ksa: "+966536667788", preferred_lang: "ar", last_visit_date: daysOffset(-3), next_recall_date: daysOffset(177), notes: "Root canal #14 completed pain-free.", created_at: new Date().toISOString() },
  { id: "p-07", clinic_id: ALPHA_ID, full_name: "Lama Al-Shammari", phone_ksa: "+966507778899", preferred_lang: "ar", last_visit_date: daysOffset(-200), next_recall_date: daysOffset(-20), notes: "Pediatric checkup for son Turki (age 7).", created_at: new Date().toISOString() },
  { id: "p-08", clinic_id: ALPHA_ID, full_name: "Yasser Al-Subaie", phone_ksa: "+966558889900", preferred_lang: "en", last_visit_date: daysOffset(-15), next_recall_date: daysOffset(165), notes: "Medgulf insurance verified.", created_at: new Date().toISOString() },
  { id: "p-09", clinic_id: ALPHA_ID, full_name: "Maha Al-Anazi", phone_ksa: "+966549990011", preferred_lang: "ar", last_visit_date: daysOffset(-185), next_recall_date: daysOffset(-5), notes: "Interested in 8 upper E-max veneers.", created_at: new Date().toISOString() },
  { id: "p-10", clinic_id: ALPHA_ID, full_name: "Khalid Al-Qahtani", phone_ksa: "+966501010202", preferred_lang: "ar", last_visit_date: null, next_recall_date: daysOffset(180), notes: "New AI Chatbot lead asking about implant pricing.", created_at: new Date().toISOString() },
  { id: "p-11", clinic_id: ALPHA_ID, full_name: "Huda Al-Shehri", phone_ksa: "+966552020303", preferred_lang: "en", last_visit_date: daysOffset(-220), next_recall_date: daysOffset(-40), notes: "Overdue 6-month recall. Prefers female doctor.", created_at: new Date().toISOString() },
  { id: "p-12", clinic_id: ALPHA_ID, full_name: "Turki Al-Rashed", phone_ksa: "+966543030404", preferred_lang: "ar", last_visit_date: daysOffset(-5), next_recall_date: daysOffset(175), notes: "Walk-in emergency root canal triage.", created_at: new Date().toISOString() },
  // Dent Care
  { id: "p-13", clinic_id: DENT_ID, full_name: "Bandar Al-Sulaiman", phone_ksa: "+966504040505", preferred_lang: "ar", last_visit_date: daysOffset(-188), next_recall_date: daysOffset(-8), notes: "Al Olaya corporate client (Bupa).", created_at: new Date().toISOString() },
  { id: "p-14", clinic_id: DENT_ID, full_name: "Amira Al-Juhani", phone_ksa: "+966555050606", preferred_lang: "en", last_visit_date: daysOffset(-192), next_recall_date: daysOffset(-12), notes: "Hollywood Smile 6-month maintenance.", created_at: new Date().toISOString() },
  { id: "p-15", clinic_id: DENT_ID, full_name: "Sultan Al-Dossary", phone_ksa: "+966566060707", preferred_lang: "ar", last_visit_date: daysOffset(-2), next_recall_date: daysOffset(178), notes: "Implant consultation scheduled.", created_at: new Date().toISOString() },
  { id: "p-16", clinic_id: DENT_ID, full_name: "Nouf Al-Bishi", phone_ksa: "+966507070808", preferred_lang: "ar", last_visit_date: daysOffset(-205), next_recall_date: daysOffset(-25), notes: "Due for scaling and polishing.", created_at: new Date().toISOString() },
  // Riyadh Specialized
  { id: "p-17", clinic_id: RIYADH_ID, full_name: "Meshal Al-Asmari", phone_ksa: "+966548080909", preferred_lang: "ar", last_visit_date: daysOffset(-190), next_recall_date: daysOffset(-10), notes: "Ishbiliyah resident, prefers 7 PM slots.", created_at: new Date().toISOString() },
  { id: "p-18", clinic_id: RIYADH_ID, full_name: "Wafa Al-Harthy", phone_ksa: "+966559091010", preferred_lang: "en", last_visit_date: daysOffset(-181), next_recall_date: daysOffset(-1), notes: "Tawuniya family plan.", created_at: new Date().toISOString() },
  { id: "p-19", clinic_id: RIYADH_ID, full_name: "Rayan Al-Malki", phone_ksa: "+966501122334", preferred_lang: "ar", last_visit_date: daysOffset(-4), next_recall_date: daysOffset(176), notes: "Booked braces adjustment.", created_at: new Date().toISOString() },
  { id: "p-20", clinic_id: RIYADH_ID, full_name: "Dalal Al-Amri", phone_ksa: "+966532233445", preferred_lang: "en", last_visit_date: daysOffset(-215), next_recall_date: daysOffset(-35), notes: "Overdue 6-month recall.", created_at: new Date().toISOString() },
];

const INITIAL_APPOINTMENTS: AppointmentRecord[] = [
  // Alpha Clinic (15 across all 5 stages)
  { id: "a-01", clinic_id: ALPHA_ID, patient_id: "p-10", doctor_id: "11111111-aaaa-4111-8111-000000000001", service_id: "11111111-bbbb-4111-8111-000000000001", booking_ref: "DF-AC-1001", appointment_date: daysOffset(1), start_time: "17:00", status: "new_lead", source: "ai_chatbot", reminder_24h_sent: false, reminder_2h_sent: false, created_at: new Date().toISOString() },
  { id: "a-02", clinic_id: ALPHA_ID, patient_id: "p-04", doctor_id: "11111111-aaaa-4111-8111-000000000003", service_id: "11111111-bbbb-4111-8111-000000000003", booking_ref: "DF-AC-1002", appointment_date: daysOffset(2), start_time: "18:30", status: "new_lead", source: "web_modal", reminder_24h_sent: false, reminder_2h_sent: false, created_at: new Date().toISOString() },
  { id: "a-03", clinic_id: ALPHA_ID, patient_id: "p-01", doctor_id: "11111111-aaaa-4111-8111-000000000002", service_id: "11111111-bbbb-4111-8111-000000000002", booking_ref: "DF-AC-1003", appointment_date: daysOffset(0), start_time: "17:30", status: "booked", source: "ai_chatbot", reminder_24h_sent: false, reminder_2h_sent: false, created_at: new Date().toISOString() },
  { id: "a-04", clinic_id: ALPHA_ID, patient_id: "p-08", doctor_id: "11111111-aaaa-4111-8111-000000000001", service_id: "11111111-bbbb-4111-8111-000000000001", booking_ref: "DF-AC-1004", appointment_date: daysOffset(0), start_time: "19:00", status: "booked", source: "web_modal", reminder_24h_sent: false, reminder_2h_sent: false, created_at: new Date().toISOString() },
  { id: "a-05", clinic_id: ALPHA_ID, patient_id: "p-12", doctor_id: "11111111-aaaa-4111-8111-000000000001", service_id: "11111111-bbbb-4111-8111-000000000004", booking_ref: "DF-AC-1005", appointment_date: daysOffset(0), start_time: "20:00", status: "booked", source: "walk_in", reminder_24h_sent: false, reminder_2h_sent: false, created_at: new Date().toISOString() },
  { id: "a-06", clinic_id: ALPHA_ID, patient_id: "p-02", doctor_id: "11111111-aaaa-4111-8111-000000000001", service_id: "11111111-bbbb-4111-8111-000000000001", booking_ref: "DF-AC-1006", appointment_date: daysOffset(1), start_time: "16:30", status: "reminder_sent", source: "ai_chatbot", reminder_24h_sent: true, reminder_2h_sent: false, created_at: new Date().toISOString() },
  { id: "a-07", clinic_id: ALPHA_ID, patient_id: "p-05", doctor_id: "11111111-aaaa-4111-8111-000000000002", service_id: "11111111-bbbb-4111-8111-000000000005", booking_ref: "DF-AC-1007", appointment_date: daysOffset(0), start_time: "18:00", status: "reminder_sent", source: "web_modal", reminder_24h_sent: true, reminder_2h_sent: true, created_at: new Date().toISOString() },
  { id: "a-08", clinic_id: ALPHA_ID, patient_id: "p-06", doctor_id: "11111111-aaaa-4111-8111-000000000003", service_id: "11111111-bbbb-4111-8111-000000000004", booking_ref: "DF-AC-1008", appointment_date: daysOffset(-3), start_time: "17:00", status: "completed", source: "ai_chatbot", reminder_24h_sent: true, reminder_2h_sent: true, created_at: new Date().toISOString() },
  { id: "a-09", clinic_id: ALPHA_ID, patient_id: "p-04", doctor_id: "11111111-aaaa-4111-8111-000000000003", service_id: "11111111-bbbb-4111-8111-000000000003", booking_ref: "DF-AC-1009", appointment_date: daysOffset(-10), start_time: "19:30", status: "completed", source: "ai_chatbot", reminder_24h_sent: true, reminder_2h_sent: true, created_at: new Date().toISOString() },
  { id: "a-10", clinic_id: ALPHA_ID, patient_id: "p-03", doctor_id: "11111111-aaaa-4111-8111-000000000002", service_id: "11111111-bbbb-4111-8111-000000000002", booking_ref: "DF-AC-1010", appointment_date: daysOffset(-210), start_time: "18:00", status: "due_recall", source: "web_modal", reminder_24h_sent: true, reminder_2h_sent: true, created_at: new Date().toISOString() },
  { id: "a-11", clinic_id: ALPHA_ID, patient_id: "p-07", doctor_id: "11111111-aaaa-4111-8111-000000000002", service_id: "11111111-bbbb-4111-8111-000000000006", booking_ref: "DF-AC-1011", appointment_date: daysOffset(-200), start_time: "16:00", status: "due_recall", source: "walk_in", reminder_24h_sent: true, reminder_2h_sent: true, created_at: new Date().toISOString() },
  { id: "a-12", clinic_id: ALPHA_ID, patient_id: "p-09", doctor_id: "11111111-aaaa-4111-8111-000000000002", service_id: "11111111-bbbb-4111-8111-000000000002", booking_ref: "DF-AC-1012", appointment_date: daysOffset(-185), start_time: "20:30", status: "due_recall", source: "ai_chatbot", reminder_24h_sent: true, reminder_2h_sent: true, created_at: new Date().toISOString() },
  { id: "a-13", clinic_id: ALPHA_ID, patient_id: "p-11", doctor_id: "11111111-aaaa-4111-8111-000000000002", service_id: "11111111-bbbb-4111-8111-000000000005", booking_ref: "DF-AC-1013", appointment_date: daysOffset(-220), start_time: "17:00", status: "due_recall", source: "web_modal", reminder_24h_sent: true, reminder_2h_sent: true, created_at: new Date().toISOString() },
  { id: "a-14", clinic_id: ALPHA_ID, patient_id: "p-08", doctor_id: "11111111-aaaa-4111-8111-000000000001", service_id: "11111111-bbbb-4111-8111-000000000001", booking_ref: "DF-AC-1014", appointment_date: daysOffset(-15), start_time: "19:00", status: "completed", source: "web_modal", reminder_24h_sent: true, reminder_2h_sent: true, created_at: new Date().toISOString() },
  { id: "a-15", clinic_id: ALPHA_ID, patient_id: "p-01", doctor_id: "11111111-aaaa-4111-8111-000000000002", service_id: "11111111-bbbb-4111-8111-000000000002", booking_ref: "DF-AC-1015", appointment_date: daysOffset(-195), start_time: "18:30", status: "due_recall", source: "ai_chatbot", reminder_24h_sent: true, reminder_2h_sent: true, created_at: new Date().toISOString() },
  // Dent Care (5)
  { id: "a-16", clinic_id: DENT_ID, patient_id: "p-13", doctor_id: "22222222-aaaa-4222-8222-000000000001", service_id: "22222222-bbbb-4222-8222-000000000001", booking_ref: "DF-DC-2001", appointment_date: daysOffset(0), start_time: "17:00", status: "booked", source: "ai_chatbot", reminder_24h_sent: true, reminder_2h_sent: false, created_at: new Date().toISOString() },
  { id: "a-17", clinic_id: DENT_ID, patient_id: "p-14", doctor_id: "22222222-aaaa-4222-8222-000000000002", service_id: "22222222-bbbb-4222-8222-000000000002", booking_ref: "DF-DC-2002", appointment_date: daysOffset(1), start_time: "18:30", status: "reminder_sent", source: "web_modal", reminder_24h_sent: true, reminder_2h_sent: false, created_at: new Date().toISOString() },
  { id: "a-18", clinic_id: DENT_ID, patient_id: "p-15", doctor_id: "22222222-aaaa-4222-8222-000000000001", service_id: "22222222-bbbb-4222-8222-000000000001", booking_ref: "DF-DC-2003", appointment_date: daysOffset(0), start_time: "19:30", status: "booked", source: "ai_chatbot", reminder_24h_sent: false, reminder_2h_sent: false, created_at: new Date().toISOString() },
  { id: "a-19", clinic_id: DENT_ID, patient_id: "p-16", doctor_id: "22222222-aaaa-4222-8222-000000000003", service_id: "22222222-bbbb-4222-8222-000000000005", booking_ref: "DF-DC-2004", appointment_date: daysOffset(-205), start_time: "17:30", status: "due_recall", source: "walk_in", reminder_24h_sent: true, reminder_2h_sent: true, created_at: new Date().toISOString() },
  { id: "a-20", clinic_id: DENT_ID, patient_id: "p-15", doctor_id: "22222222-aaaa-4222-8222-000000000001", service_id: "22222222-bbbb-4222-8222-000000000001", booking_ref: "DF-DC-2005", appointment_date: daysOffset(-2), start_time: "16:00", status: "completed", source: "web_modal", reminder_24h_sent: true, reminder_2h_sent: true, created_at: new Date().toISOString() },
  // Riyadh Specialized (5)
  { id: "a-21", clinic_id: RIYADH_ID, patient_id: "p-17", doctor_id: "33333333-aaaa-4333-8333-000000000001", service_id: "33333333-bbbb-4333-8333-000000000001", booking_ref: "DF-RS-3001", appointment_date: daysOffset(0), start_time: "19:00", status: "booked", source: "ai_chatbot", reminder_24h_sent: true, reminder_2h_sent: false, created_at: new Date().toISOString() },
  { id: "a-22", clinic_id: RIYADH_ID, patient_id: "p-18", doctor_id: "33333333-aaaa-4333-8333-000000000002", service_id: "33333333-bbbb-4333-8333-000000000002", booking_ref: "DF-RS-3002", appointment_date: daysOffset(1), start_time: "17:00", status: "new_lead", source: "ai_chatbot", reminder_24h_sent: false, reminder_2h_sent: false, created_at: new Date().toISOString() },
  { id: "a-23", clinic_id: RIYADH_ID, patient_id: "p-19", doctor_id: "33333333-aaaa-4333-8333-000000000003", service_id: "33333333-bbbb-4333-8333-000000000003", booking_ref: "DF-RS-3003", appointment_date: daysOffset(0), start_time: "20:00", status: "reminder_sent", source: "web_modal", reminder_24h_sent: true, reminder_2h_sent: false, created_at: new Date().toISOString() },
  { id: "a-24", clinic_id: RIYADH_ID, patient_id: "p-19", doctor_id: "33333333-aaaa-4333-8333-000000000003", service_id: "33333333-bbbb-4333-8333-000000000003", booking_ref: "DF-RS-3004", appointment_date: daysOffset(-4), start_time: "18:00", status: "completed", source: "walk_in", reminder_24h_sent: true, reminder_2h_sent: true, created_at: new Date().toISOString() },
  { id: "a-25", clinic_id: RIYADH_ID, patient_id: "p-20", doctor_id: "33333333-aaaa-4333-8333-000000000002", service_id: "33333333-bbbb-4333-8333-000000000005", booking_ref: "DF-RS-3005", appointment_date: daysOffset(-215), start_time: "17:30", status: "due_recall", source: "ai_chatbot", reminder_24h_sent: true, reminder_2h_sent: true, created_at: new Date().toISOString() },
];

const INITIAL_LEADS: ChatLeadRecord[] = [
  { id: "l-01", clinic_id: ALPHA_ID, visitor_name: "Khalid Al-Qahtani", phone_ksa: "+966501010202", inquiry_summary: "Asked about Swiss dental implants starting SAR price and Bupa coverage", detected_lang: "ar", status: "qualified", created_at: new Date().toISOString() },
  { id: "l-02", clinic_id: ALPHA_ID, visitor_name: "Noura Al-Otaibi", phone_ksa: "+966501112233", inquiry_summary: "Booked evening veneer consultation with Dr. Noura Al-Saud", detected_lang: "ar", status: "booked", created_at: new Date().toISOString() },
];

const globalStore = globalThis as unknown as {
  __dentaflowStore?: {
    patients: PatientRecord[];
    appointments: AppointmentRecord[];
    chatLeads: ChatLeadRecord[];
  };
};

export function getFallbackStore() {
  if (!globalStore.__dentaflowStore) {
    globalStore.__dentaflowStore = {
      patients: structuredClone(INITIAL_PATIENTS),
      appointments: structuredClone(INITIAL_APPOINTMENTS),
      chatLeads: structuredClone(INITIAL_LEADS),
    };
  }
  return globalStore.__dentaflowStore;
}
