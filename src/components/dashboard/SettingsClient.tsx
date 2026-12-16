"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ExternalLink } from "lucide-react";
import { ALL_CLINIC_PRESETS } from "@/config/clinic.config";
import type { ClinicPreset } from "@/config/types";
import { AdminShell, type AdminSession } from "./AdminShell";

export function SettingsClient({
  clinic,
  locale,
}: {
  clinic: ClinicPreset;
  locale: "en" | "ar";
}) {
  const isAr = locale === "ar";
  const [isSuperAdmin, setIsSuperAdmin] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("dentaflow_admin_session");
      if (raw) {
        const parsed = JSON.parse(raw) as AdminSession;
        setIsSuperAdmin(parsed.role === "super_admin");
      }
    } catch {
      setIsSuperAdmin(false);
    }
  }, []);

  const visiblePresets = isSuperAdmin ? ALL_CLINIC_PRESETS : [clinic];

  return (
    <AdminShell clinic={clinic} locale={locale}>
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#0F172A]">
            {isAr ? "إعدادات الهوية البيضاء (White-Label)" : "White-Label Clinic Configuration"}
          </h1>
          <p className="text-sm text-[#64748B]">
            {isSuperAdmin
              ? isAr
                ? "معاينة إعدادات العيادات الثلاث في الرياض والتحكم عبر NEXT_PUBLIC_CLINIC_SLUG"
                : "Switch between the 3 Riyadh dental clinic presets controlled by NEXT_PUBLIC_CLINIC_SLUG"
              : isAr
              ? "إعدادات عيادتك الحالية"
              : "Your clinic configuration"}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {visiblePresets.map((preset) => {
            const active = preset.slug === clinic.slug;
            return (
              <div
                key={preset.slug}
                className={`rounded-lg border p-5 bg-white shadow-card ${
                  active ? "border-[#00685F] ring-1 ring-[#00685F]" : "border-[#E2E8F0]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded bg-[#F1F5F9] px-2 py-0.5 font-mono text-xs font-semibold text-[#0F172A]">
                    {preset.slug}
                  </span>
                  {active && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F4F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#00685F]">
                      <CheckCircle2 className="h-3 w-3" />
                      Active
                    </span>
                  )}
                </div>

                <h2 className="mt-3 font-display text-base font-bold text-[#0F172A]">
                  {preset.name.en}
                </h2>
                <p className="font-arabic text-sm font-semibold text-[#0D9488]">
                  {preset.name.ar}
                </p>
                <p className="mt-2 text-xs text-[#64748B]">
                  {preset.district.en} • {preset.doctors.length} Doctors • {preset.services.length} Services
                </p>

                <div className="mt-4 flex gap-2">
                  {isSuperAdmin && (
                    <Link
                      href={`/${locale}/dashboard/settings?clinic=${preset.slug}`}
                      className="flex-1 rounded-md border border-[#CBD5E1] py-2 text-center text-xs font-semibold text-[#0F172A] hover:border-[#0D9488]"
                    >
                      {isAr ? "تفعيل المعاينة" : "Preview Admin"}
                    </Link>
                  )}
                  <Link
                    href={`/${locale}?clinic=${preset.slug}`}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-md bg-[#00685F] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0D9488]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Site</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AdminShell>
  );
}
