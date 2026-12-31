import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getClinicConfig } from "@/config/clinic.config";
import { updatePatientNotes } from "@/lib/supabase/queries";

const patchNotesSchema = z.object({
  clinicSlug: z.string().optional(),
  patientId: z.string().min(1),
  notes: z.string().max(2000),
});

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = patchNotesSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false, error: "Invalid payload" }, { status: 400 });
    }
    const clinic = getClinicConfig(parsed.data.clinicSlug);
    const ok = await updatePatientNotes(clinic.id, parsed.data.patientId, parsed.data.notes);
    return NextResponse.json({ ok });
  } catch {
    return NextResponse.json({ ok: false, error: "Failed to save clinical notes" }, { status: 500 });
  }
}
