import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import type { ClinicSlug } from "@/config/types";

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(4),
});

export interface AdminSession {
  role: "super_admin" | "clinic_admin";
  allowedClinic: ClinicSlug | null;
  email: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email and password." },
        { status: 400 }
      );
    }

    const email = parsed.data.email.trim().toLowerCase();
    const password = parsed.data.password;

    const accounts: {
      email: string;
      password: string;
      role: "super_admin" | "clinic_admin";
      allowedClinic: ClinicSlug | null;
    }[] = [
      {
        email: (process.env.NEXT_PUBLIC_DEMO_ADMIN_EMAIL || "admin@dentaflow.sa").toLowerCase(),
        password: process.env.SUPER_ADMIN_PASSWORD || process.env.DEMO_ADMIN_PASSWORD || "DentaFlowRiyadh2026!",
        role: "super_admin",
        allowedClinic: null,
      },
      {
        email: "alpha@dentaflow.sa",
        password: process.env.ALPHA_ADMIN_PASSWORD || "AlphaMuruj2026!",
        role: "clinic_admin",
        allowedClinic: "alpha-clinic",
      },
      {
        email: "dentcare@dentaflow.sa",
        password: process.env.DENTCARE_ADMIN_PASSWORD || "DentCareOlaya2026!",
        role: "clinic_admin",
        allowedClinic: "dent-care",
      },
      {
        email: "specialized@dentaflow.sa",
        password: process.env.SPECIALIZED_ADMIN_PASSWORD || "SpecializedRiyadh2026!",
        role: "clinic_admin",
        allowedClinic: "riyadh-specialized",
      },
    ];

    const matched = accounts.find(
      (acc) => acc.email === email && acc.password === password
    );

    if (!matched) {
      return NextResponse.json(
        { ok: false, error: "Invalid admin email or password." },
        { status: 401 }
      );
    }

    const session: AdminSession = {
      role: matched.role,
      allowedClinic: matched.allowedClinic,
      email: matched.email,
    };

    return NextResponse.json({ ok: true, session });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process login." },
      { status: 500 }
    );
  }
}
