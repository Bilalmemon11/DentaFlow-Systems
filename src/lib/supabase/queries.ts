import { createAdminClient } from "./server";
import { getFallbackStore } from "./fallback-store";
import type {
  AppointmentRecord,
  AppointmentSource,
  AppointmentStatus,
  ChatLeadRecord,
  PatientRecord,
  TimeSlotItem,
} from "./types";
import { generateBookingRef, normalizeKsaPhone } from "../utils";
import type { ClinicPreset } from "@/config/types";

const EVENING_SLOTS: { time: string; label: string }[] = [
  { time: "16:00", label: "4:00 PM" },
  { time: "16:30", label: "4:30 PM" },
  { time: "17:00", label: "5:00 PM" },
  { time: "17:30", label: "5:30 PM" },
  { time: "18:00", label: "6:00 PM" },
  { time: "18:30", label: "6:30 PM" },
  { time: "19:00", label: "7:00 PM" },
  { time: "19:30", label: "7:30 PM" },
  { time: "20:00", label: "8:00 PM" },
  { time: "20:30", label: "8:30 PM" },
  { time: "21:00", label: "9:00 PM" },
];

export async function getAvailableSlots(
  clinic: ClinicPreset,
  date: string,
  doctorId?: string | null
): Promise<TimeSlotItem[]> {
  const supabase = createAdminClient();
  let bookedTimes: string[] = [];

  if (supabase) {
    let query = supabase
      .from("appointments")
      .select("start_time")
      .eq("clinic_id", clinic.id)
      .eq("appointment_date", date)
      .neq("status", "cancelled");

    if (doctorId && doctorId !== "first-available") {
      query = query.eq("doctor_id", doctorId);
    }
    const { data } = await query;
    bookedTimes = (data ?? []).map((r) => r.start_time);
  } else {
    const store = getFallbackStore();
    bookedTimes = store.appointments
      .filter(
        (a) =>
          a.clinic_id === clinic.id &&
          a.appointment_date === date &&
          a.status !== "cancelled" &&
          (!doctorId || doctorId === "first-available" || a.doctor_id === doctorId)
      )
      .map((a) => a.start_time);
  }

  return EVENING_SLOTS.map((slot) => ({
    time: slot.time,
    label: slot.label,
    available: !bookedTimes.includes(slot.time),
  }));
}

export async function createAppointment(params: {
  clinic: ClinicPreset;
  fullName: string;
  phoneKsa: string;
  preferredLang: "en" | "ar";
  serviceId: string;
  doctorId?: string | null;
  appointmentDate: string;
  startTime: string;
  source?: AppointmentSource;
}): Promise<{
  ok: boolean;
  error?: string;
  appointment?: AppointmentRecord;
  patient?: PatientRecord;
}> {
  const normalizedPhone = normalizeKsaPhone(params.phoneKsa);
  if (!normalizedPhone) {
    return { ok: false, error: "Invalid Saudi mobile number (+966 5X XXX XXXX)." };
  }

  const resolvedDoctorId =
    params.doctorId && params.doctorId !== "first-available"
      ? params.doctorId
      : params.clinic.doctors[0].id;

  const bookingRef = generateBookingRef(params.clinic.slug);
  const supabase = createAdminClient();

  if (supabase) {
    // Check double booking
    const { data: existing } = await supabase
      .from("appointments")
      .select("id")
      .eq("clinic_id", params.clinic.id)
      .eq("doctor_id", resolvedDoctorId)
      .eq("appointment_date", params.appointmentDate)
      .eq("start_time", params.startTime)
      .neq("status", "cancelled")
      .maybeSingle();

    if (existing) {
      return { ok: false, error: "Selected slot is already booked. Please choose another time." };
    }

    // Upsert patient in CRM
    const { data: patient, error: patientErr } = await supabase
      .from("patients")
      .upsert(
        {
          clinic_id: params.clinic.id,
          full_name: params.fullName.trim(),
          phone_ksa: normalizedPhone,
          preferred_lang: params.preferredLang,
        },
        { onConflict: "clinic_id,phone_ksa" }
      )
      .select()
      .single();

    if (patientErr || !patient) {
      return { ok: false, error: patientErr?.message ?? "Failed to save patient profile." };
    }

    const { data: appointment, error: apptErr } = await supabase
      .from("appointments")
      .insert({
        clinic_id: params.clinic.id,
        patient_id: patient.id,
        doctor_id: resolvedDoctorId,
        service_id: params.serviceId,
        booking_ref: bookingRef,
        appointment_date: params.appointmentDate,
        start_time: params.startTime,
        status: "booked",
        source: params.source ?? "web_modal",
      })
      .select()
      .single();

    if (apptErr || !appointment) {
      return { ok: false, error: apptErr?.message ?? "Failed to create appointment." };
    }

    return { ok: true, appointment, patient };
  }

  // Fallback in-memory multi-clinic store
  const store = getFallbackStore();
  const clash = store.appointments.find(
    (a) =>
      a.clinic_id === params.clinic.id &&
      a.doctor_id === resolvedDoctorId &&
      a.appointment_date === params.appointmentDate &&
      a.start_time === params.startTime &&
      a.status !== "cancelled"
  );
  if (clash) {
    return { ok: false, error: "Selected slot is already booked. Please choose another time." };
  }

  let patient = store.patients.find(
    (p) => p.clinic_id === params.clinic.id && p.phone_ksa === normalizedPhone
  );
  if (!patient) {
    patient = {
      id: `p-${Date.now()}`,
      clinic_id: params.clinic.id,
      full_name: params.fullName.trim(),
      phone_ksa: normalizedPhone,
      preferred_lang: params.preferredLang,
      last_visit_date: null,
      next_recall_date: null,
      notes: "",
      created_at: new Date().toISOString(),
    };
    store.patients.unshift(patient);
  } else {
    patient.full_name = params.fullName.trim();
    patient.preferred_lang = params.preferredLang;
  }

  const appointment: AppointmentRecord = {
    id: `a-${Date.now()}`,
    clinic_id: params.clinic.id,
    patient_id: patient.id,
    doctor_id: resolvedDoctorId,
    service_id: params.serviceId,
    booking_ref: bookingRef,
    appointment_date: params.appointmentDate,
    start_time: params.startTime,
    status: "booked",
    source: params.source ?? "web_modal",
    reminder_24h_sent: false,
    reminder_2h_sent: false,
    created_at: new Date().toISOString(),
    patient,
  };
  store.appointments.unshift(appointment);

  return { ok: true, appointment, patient };
}

export async function findAndManageBooking(params: {
  clinicId: string;
  phoneKsa: string;
  action: "lookup" | "cancel" | "reschedule";
  newDate?: string;
  newTime?: string;
}): Promise<{ ok: boolean; message: string; bookings: AppointmentRecord[] }> {
  const normalized = normalizeKsaPhone(params.phoneKsa);
  if (!normalized) {
    return { ok: false, message: "Invalid +966 phone number.", bookings: [] };
  }

  const supabase = createAdminClient();
  if (supabase) {
    const { data: patient } = await supabase
      .from("patients")
      .select("*")
      .eq("clinic_id", params.clinicId)
      .eq("phone_ksa", normalized)
      .maybeSingle();

    if (!patient) {
      return { ok: true, message: "No bookings found for this number.", bookings: [] };
    }

    const { data: appts } = await supabase
      .from("appointments")
      .select("*")
      .eq("clinic_id", params.clinicId)
      .eq("patient_id", patient.id)
      .neq("status", "cancelled")
      .order("appointment_date", { ascending: false });

    const list = (appts ?? []) as AppointmentRecord[];
    if (list.length === 0) {
      return { ok: true, message: "No active appointments found.", bookings: [] };
    }

    if (params.action === "cancel") {
      await supabase
        .from("appointments")
        .update({ status: "cancelled" })
        .eq("id", list[0].id)
        .eq("clinic_id", params.clinicId);
      list[0].status = "cancelled";
      return { ok: true, message: `Cancelled booking ${list[0].booking_ref}.`, bookings: list };
    }

    if (params.action === "reschedule" && params.newDate && params.newTime) {
      await supabase
        .from("appointments")
        .update({ appointment_date: params.newDate, start_time: params.newTime })
        .eq("id", list[0].id)
        .eq("clinic_id", params.clinicId);
      list[0].appointment_date = params.newDate;
      list[0].start_time = params.newTime;
      return {
        ok: true,
        message: `Rescheduled ${list[0].booking_ref} to ${params.newDate} at ${params.newTime}.`,
        bookings: list,
      };
    }

    return { ok: true, message: `Found ${list.length} booking(s).`, bookings: list };
  }

  const store = getFallbackStore();
  const patient = store.patients.find(
    (p) => p.clinic_id === params.clinicId && p.phone_ksa === normalized
  );
  if (!patient) {
    return { ok: true, message: "No bookings found for this number.", bookings: [] };
  }
  const list = store.appointments.filter(
    (a) => a.clinic_id === params.clinicId && a.patient_id === patient.id && a.status !== "cancelled"
  );
  if (list.length === 0) {
    return { ok: true, message: "No active appointments found.", bookings: [] };
  }
  if (params.action === "cancel") {
    list[0].status = "cancelled";
    return { ok: true, message: `Cancelled booking ${list[0].booking_ref}.`, bookings: list };
  }
  if (params.action === "reschedule" && params.newDate && params.newTime) {
    list[0].appointment_date = params.newDate;
    list[0].start_time = params.newTime;
    return {
      ok: true,
      message: `Rescheduled ${list[0].booking_ref} to ${params.newDate} at ${params.newTime}.`,
      bookings: list,
    };
  }
  return { ok: true, message: `Found ${list.length} booking(s).`, bookings: list };
}

export async function getClinicDashboardData(clinic: ClinicPreset): Promise<{
  patients: PatientRecord[];
  appointments: AppointmentRecord[];
  chatLeads: ChatLeadRecord[];
}> {
  const supabase = createAdminClient();
  if (supabase) {
    const [{ data: patients }, { data: appointments }, { data: chatLeads }] = await Promise.all([
      supabase.from("patients").select("*").eq("clinic_id", clinic.id).order("created_at", { ascending: false }),
      supabase.from("appointments").select("*").eq("clinic_id", clinic.id).order("appointment_date", { ascending: true }),
      supabase.from("chat_leads").select("*").eq("clinic_id", clinic.id).order("created_at", { ascending: false }),
    ]);

    const patientMap = new Map((patients ?? []).map((p) => [p.id, p]));
    const enrichedAppts = ((appointments ?? []) as AppointmentRecord[]).map((a) => ({
      ...a,
      patient: patientMap.get(a.patient_id),
    }));

    return {
      patients: (patients ?? []) as PatientRecord[],
      appointments: enrichedAppts,
      chatLeads: (chatLeads ?? []) as ChatLeadRecord[],
    };
  }

  const store = getFallbackStore();
  const patients = store.patients.filter((p) => p.clinic_id === clinic.id);
  const patientMap = new Map(patients.map((p) => [p.id, p]));
  const appointments = store.appointments
    .filter((a) => a.clinic_id === clinic.id)
    .map((a) => ({ ...a, patient: patientMap.get(a.patient_id) }));
  const chatLeads = store.chatLeads.filter((l) => l.clinic_id === clinic.id);

  return { patients, appointments, chatLeads };
}

export async function updateAppointmentStatus(
  clinicId: string,
  appointmentId: string,
  status: AppointmentStatus,
  flags?: { reminder_24h_sent?: boolean; reminder_2h_sent?: boolean }
): Promise<boolean> {
  const supabase = createAdminClient();
  if (supabase) {
    const { error } = await supabase
      .from("appointments")
      .update({ status, ...flags })
      .eq("id", appointmentId)
      .eq("clinic_id", clinicId);
    return !error;
  }

  const store = getFallbackStore();
  const appt = store.appointments.find(
    (a) => a.id === appointmentId && a.clinic_id === clinicId
  );
  if (!appt) return false;
  appt.status = status;
  if (flags?.reminder_24h_sent !== undefined) appt.reminder_24h_sent = flags.reminder_24h_sent;
  if (flags?.reminder_2h_sent !== undefined) appt.reminder_2h_sent = flags.reminder_2h_sent;
  return true;
}

export async function updatePatientNotes(
  clinicId: string,
  patientId: string,
  notes: string
): Promise<boolean> {
  const supabase = createAdminClient();
  if (supabase) {
    const { error } = await supabase
      .from("patients")
      .update({ notes })
      .eq("id", patientId)
      .eq("clinic_id", clinicId);
    return !error;
  }

  const store = getFallbackStore();
  const patient = store.patients.find(
    (p) => p.id === patientId && p.clinic_id === clinicId
  );
  if (!patient) return false;
  patient.notes = notes;
  return true;
}

export async function logChatLead(params: {
  clinicId: string;
  visitorName?: string | null;
  phoneKsa?: string | null;
  inquirySummary: string;
  detectedLang: "en" | "ar";
  status?: "new" | "qualified" | "booked" | "closed";
}): Promise<void> {
  const supabase = createAdminClient();
  if (supabase) {
    await supabase.from("chat_leads").insert({
      clinic_id: params.clinicId,
      visitor_name: params.visitorName ?? null,
      phone_ksa: params.phoneKsa ?? null,
      inquiry_summary: params.inquirySummary,
      detected_lang: params.detectedLang,
      status: params.status ?? "new",
    });
    return;
  }

  const store = getFallbackStore();
  store.chatLeads.unshift({
    id: `l-${Date.now()}`,
    clinic_id: params.clinicId,
    visitor_name: params.visitorName ?? null,
    phone_ksa: params.phoneKsa ?? null,
    inquiry_summary: params.inquirySummary,
    detected_lang: params.detectedLang,
    status: params.status ?? "new",
    created_at: new Date().toISOString(),
  });
}
