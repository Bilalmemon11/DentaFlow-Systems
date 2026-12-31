export type AppointmentStatus =
  | "new_lead"
  | "booked"
  | "reminder_sent"
  | "completed"
  | "due_recall"
  | "cancelled"
  | "no_show";

export type AppointmentSource = "web_modal" | "ai_chatbot" | "walk_in" | "whatsapp";

export interface PatientRecord {
  id: string;
  clinic_id: string;
  full_name: string;
  phone_ksa: string;
  preferred_lang: "en" | "ar";
  last_visit_date: string | null;
  next_recall_date: string | null;
  notes: string;
  created_at: string;
}

export interface AppointmentRecord {
  id: string;
  clinic_id: string;
  patient_id: string;
  doctor_id: string;
  service_id: string;
  booking_ref: string;
  appointment_date: string;
  start_time: string;
  status: AppointmentStatus;
  source: AppointmentSource;
  reminder_24h_sent: boolean;
  reminder_2h_sent: boolean;
  created_at: string;
  patient?: PatientRecord;
}

export interface ChatLeadRecord {
  id: string;
  clinic_id: string;
  visitor_name: string | null;
  phone_ksa: string | null;
  inquiry_summary: string;
  detected_lang: "en" | "ar";
  status: "new" | "qualified" | "booked" | "closed";
  created_at: string;
}

export interface TimeSlotItem {
  time: string; // e.g. "17:00"
  label: string; // e.g. "5:00 PM"
  available: boolean;
}
