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
      password: string | undefined;
      role: "super_admin" | "clinic_admin";
      allowedClinic: ClinicSlug | null;
    }[] = [
      {
        email: (process.env.SUPER_ADMIN_EMAIL || "admin@dentaflow.sa").toLowerCase(),
        password: process.env.SUPER_ADMIN_PASSWORD,
        role: "super_admin",
        allowedClinic: null,
      },
      {
        email: (process.env.ALPHA_ADMIN_EMAIL || "alpha@dentaflow.sa").toLowerCase(),
        password: process.env.ALPHA_ADMIN_PASSWORD,
        role: "clinic_admin",
        allowedClinic: "alpha-clinic",
      },
      {
        email: (process.env.DENTCARE_ADMIN_EMAIL || "dentcare@dentaflow.sa").toLowerCase(),
        password: process.env.DENTCARE_ADMIN_PASSWORD,
        role: "clinic_admin",
        allowedClinic: "dent-care",
      },
      {
        email: (process.env.SPECIALIZED_ADMIN_EMAIL || "specialized@dentaflow.sa").toLowerCase(),
        password: process.env.SPECIALIZED_ADMIN_PASSWORD,
        role: "clinic_admin",
        allowedClinic: "riyadh-specialized",
      },
    ];

    const matched = accounts.find(
      (acc) => acc.email === email && Boolean(acc.password) && acc.password === password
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
