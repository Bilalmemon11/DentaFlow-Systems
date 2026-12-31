import type { ClinicPreset, ClinicSlug } from "./types";
import { alphaClinicPreset } from "./presets/alpha-clinic";
import { dentCarePreset } from "./presets/dent-care";
import { riyadhSpecializedPreset } from "./presets/riyadh-specialized";

export const CLINIC_PRESETS: Record<ClinicSlug, ClinicPreset> = {
  "alpha-clinic": alphaClinicPreset,
  "dent-care": dentCarePreset,
  "riyadh-specialized": riyadhSpecializedPreset,
};

export const ALL_CLINIC_PRESETS: ClinicPreset[] = [
  alphaClinicPreset,
  dentCarePreset,
  riyadhSpecializedPreset,
];

export function isValidClinicSlug(slug: string | undefined | null): slug is ClinicSlug {
  return slug === "alpha-clinic" || slug === "dent-care" || slug === "riyadh-specialized";
}

export function getActiveClinicSlug(overrideSlug?: string | null): ClinicSlug {
  if (isValidClinicSlug(overrideSlug)) {
    return overrideSlug;
  }
  const envSlug = process.env.NEXT_PUBLIC_CLINIC_SLUG;
  if (isValidClinicSlug(envSlug)) {
    return envSlug;
  }
  return "alpha-clinic";
}

export function getClinicConfig(overrideSlug?: string | null): ClinicPreset {
  const slug = getActiveClinicSlug(overrideSlug);
  return CLINIC_PRESETS[slug];
}
