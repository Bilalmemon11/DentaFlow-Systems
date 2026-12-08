import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getClinicConfig } from "@/config/clinic.config";
import {
  createAppointment,
  getAvailableSlots,
  getClinicDashboardData,
  updateAppointmentStatus,
} from "@/lib/supabase/queries";
import {
  buildBookingConfirmationMessage,
  buildWhatsAppLink,
} from "@/lib/notifications/whatsapp";
import type { AppointmentStatus } from "@/lib/supabase/types";

const createSchema = z.object({
  clinicSlug: z.string().optional(),
  fullName: z.string().min(2),
  phoneKsa: z.string().min(9),
  preferredLang: z.enum(["en", "ar"]).default("en"),
  serviceId: z.string().min(1),
  doctorId: z.string().optional().nullable(),
  appointmentDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  startTime: z.string().regex(/^\d{2}:\d{2}$/),
  source: z.enum(["web_modal", "ai_chatbot", "walk_in", "whatsapp"]).optional(),
});

const patchSchema = z.object({
  clinicSlug: z.string().optional(),
  appointmentId: z.string().min(1),
  status: z.enum([
    "new_lead",
    "booked",
    "reminder_sent",
    "completed",
    "due_recall",
    "cancelled",
    "no_show",
  ]),
});

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const clinicSlug = searchParams.get("clinicSlug");
  const date = searchParams.get("date");
  const doctorId = searchParams.get("doctorId");
  const mode = searchParams.get("mode");

  const clinic = getClinicConfig(clinicSlug);

  if (mode === "dashboard") {
    const data = await getClinicDashboardData(clinic);
    return NextResponse.json({ clinicSlug: clinic.slug, ...data });
  }

  const targetDate = date || new Date().toISOString().split("T")[0];
  const slots = await getAvailableSlots(clinic, targetDate, doctorId);

  return NextResponse.json({
    clinicSlug: clinic.slug,
    date: targetDate,
    slots,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid booking fields", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const clinic = getClinicConfig(parsed.data.clinicSlug);
    const result = await createAppointment({
      clinic,
      fullName: parsed.data.fullName,
      phoneKsa: parsed.data.phoneKsa,
      preferredLang: parsed.data.preferredLang,
      serviceId: parsed.data.serviceId,
      doctorId: parsed.data.doctorId,
      appointmentDate: parsed.data.appointmentDate,
      startTime: parsed.data.startTime,
      source: parsed.data.source ?? "web_modal",
    });

    if (!result.ok || !result.appointment) {
      return NextResponse.json(
        { ok: false, error: result.error ?? "Booking failed" },
        { status: 409 }
      );
    }

    const service =
      clinic.services.find((s) => s.id === result.appointment!.service_id) ??
      clinic.services[0];
    const doctor =
      clinic.doctors.find((d) => d.id === result.appointment!.doctor_id) ??
      clinic.doctors[0];

    const waMessage = buildBookingConfirmationMessage({
      clinic,
      patientName: parsed.data.fullName,
      serviceTitle:
        parsed.data.preferredLang === "ar" ? service.title.ar : service.title.en,
      doctorName:
        parsed.data.preferredLang === "ar" ? doctor.name.ar : doctor.name.en,
      date: parsed.data.appointmentDate,
      time: parsed.data.startTime,
      bookingRef: result.appointment.booking_ref,
      lang: parsed.data.preferredLang,
    });

    return NextResponse.json({
      ok: true,
      bookingRef: result.appointment.booking_ref,
      appointment: result.appointment,
      whatsappUrl: buildWhatsAppLink(clinic.whatsapp, waMessage),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unexpected error creating appointment" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = patchSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
    }
    const clinic = getClinicConfig(parsed.data.clinicSlug);
    const updated = await updateAppointmentStatus(
      clinic.id,
      parsed.data.appointmentId,
      parsed.data.status as AppointmentStatus
    );
    return NextResponse.json({ ok: updated });
  } catch {
    return NextResponse.json({ ok: false, error: "Failed to update status" }, { status: 500 });
  }
}
