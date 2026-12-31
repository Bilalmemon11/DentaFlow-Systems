import { tool } from "ai";
import { z } from "zod";
import type { ClinicPreset } from "@/config/types";
import {
  createAppointment,
  findAndManageBooking,
  getAvailableSlots,
  logChatLead,
} from "../supabase/queries";

export function buildBookingTools(clinic: ClinicPreset, detectedLang: "en" | "ar") {
  return {
    getClinicInfo: tool({
      description:
        "Get clinic location, working hours, accepted Saudi insurance providers (Bupa Arabia, Tawuniya, Medgulf), doctors, and starting SAR prices.",
      parameters: z.object({
        topic: z
          .enum(["all", "prices", "insurance", "hours", "doctors"])
          .optional()
          .default("all"),
      }),
      execute: async () => {
        await logChatLead({
          clinicId: clinic.id,
          inquirySummary: "Requested clinic info / SAR pricing / insurance",
          detectedLang,
          status: "new",
        });

        return {
          clinicName: clinic.name,
          district: clinic.district,
          address: clinic.address,
          workingHours: clinic.workingHours,
          acceptedInsurance: clinic.acceptedInsurance,
          phone: clinic.phone,
          whatsapp: clinic.whatsapp,
          services: clinic.services.map((s) => ({
            id: s.id,
            titleEn: s.title.en,
            titleAr: s.title.ar,
            priceFromSar: s.priceFromSar,
            durationMins: s.durationMins,
          })),
          doctors: clinic.doctors.map((d) => ({
            id: d.id,
            nameEn: d.name.en,
            nameAr: d.name.ar,
            specialtyEn: d.specialty.en,
            specialtyAr: d.specialty.ar,
          })),
        };
      },
    }),

    checkAvailableSlots: tool({
      description:
        "Query live open appointment slots from the database for a given date (YYYY-MM-DD) and optional doctorId.",
      parameters: z.object({
        date: z.string().describe("Date in YYYY-MM-DD format"),
        doctorId: z.string().optional().describe("Optional doctor UUID"),
      }),
      execute: async ({ date, doctorId }) => {
        const slots = await getAvailableSlots(clinic, date, doctorId);
        const openSlots = slots.filter((s) => s.available);
        return {
          date,
          openCount: openSlots.length,
          openSlots: openSlots.slice(0, 6),
        };
      },
    }),

    bookAppointment: tool({
      description:
        "Book a confirmed dental appointment in Supabase CRM with source='ai_chatbot'. Requires fullName, phoneKsa (+966 5X XXX XXXX), serviceId, appointmentDate (YYYY-MM-DD), and startTime (HH:MM).",
      parameters: z.object({
        fullName: z.string().min(2),
        phoneKsa: z.string().min(9),
        serviceId: z.string(),
        doctorId: z.string().optional(),
        appointmentDate: z.string(),
        startTime: z.string(),
      }),
      execute: async ({
        fullName,
        phoneKsa,
        serviceId,
        doctorId,
        appointmentDate,
        startTime,
      }) => {
        const matchedService =
          clinic.services.find((s) => s.id === serviceId || s.slug === serviceId) ??
          clinic.services[0];

        const result = await createAppointment({
          clinic,
          fullName,
          phoneKsa,
          preferredLang: detectedLang,
          serviceId: matchedService.id,
          doctorId,
          appointmentDate,
          startTime,
          source: "ai_chatbot",
        });

        if (result.ok) {
          await logChatLead({
            clinicId: clinic.id,
            visitorName: fullName,
            phoneKsa: result.patient?.phone_ksa ?? phoneKsa,
            inquirySummary: `AI Booked ${matchedService.title.en} on ${appointmentDate} at ${startTime}`,
            detectedLang,
            status: "booked",
          });
        }

        return result;
      },
    }),

    manageExistingBooking: tool({
      description:
        "Look up, reschedule, or cancel an existing appointment by the patient's Saudi mobile number (+966).",
      parameters: z.object({
        phoneKsa: z.string(),
        action: z.enum(["lookup", "cancel", "reschedule"]),
        newDate: z.string().optional(),
        newTime: z.string().optional(),
      }),
      execute: async ({ phoneKsa, action, newDate, newTime }) => {
        return findAndManageBooking({
          clinicId: clinic.id,
          phoneKsa,
          action,
          newDate,
          newTime,
        });
      },
    }),
  };
}
