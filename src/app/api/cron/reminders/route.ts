import { NextRequest, NextResponse } from "next/server";
import { ALL_CLINIC_PRESETS } from "@/config/clinic.config";
import {
  getClinicDashboardData,
  updateAppointmentStatus,
} from "@/lib/supabase/queries";

export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  const secret = process.env.CRON_SECRET;

  if (secret && !secret.includes("your-random-cron-secret") && authHeader !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let processed24h = 0;
  let processed2h = 0;
  const today = new Date().toISOString().split("T")[0];
  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);
  const tomorrow = tomorrowDate.toISOString().split("T")[0];

  for (const clinic of ALL_CLINIC_PRESETS) {
    const { appointments } = await getClinicDashboardData(clinic);
    for (const appt of appointments) {
      if (appt.status === "booked" && appt.appointment_date === tomorrow && !appt.reminder_24h_sent) {
        await updateAppointmentStatus(clinic.id, appt.id, "reminder_sent", {
          reminder_24h_sent: true,
        });
        processed24h++;
      } else if (
        (appt.status === "booked" || appt.status === "reminder_sent") &&
        appt.appointment_date === today &&
        !appt.reminder_2h_sent
      ) {
        await updateAppointmentStatus(clinic.id, appt.id, "reminder_sent", {
          reminder_2h_sent: true,
        });
        processed2h++;
      }
    }
  }

  return NextResponse.json({
    ok: true,
    ranAt: new Date().toISOString(),
    processed24h,
    processed2h,
  });
}
