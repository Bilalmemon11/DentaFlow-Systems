"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  LayoutDashboard,
  Kanban,
  CalendarDays,
  Users,
  BellRing,
  Settings,
  ExternalLink,
  Search,
  Globe,
  Plus,
  LogOut,
  ShieldCheck,
  Stethoscope,
  Menu,
  X,
} from "lucide-react";
import { ALL_CLINIC_PRESETS } from "@/config/clinic.config";
import type { ClinicPreset, ClinicSlug } from "@/config/types";
import { WalkInModal } from "./WalkInModal";

export interface AdminSession {
  role: "super_admin" | "clinic_admin";
  allowedClinic: ClinicSlug | null;
  email: string;
}

interface AdminShellProps {
  clinic: ClinicPreset;
  locale: "en" | "ar";
  children: ReactNode;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  onRefresh?: () => void;
}

const SESSION_KEY = "dentaflow_admin_session";

export function AdminShell({
  clinic,
  locale,
  children,
  searchQuery = "",
  onSearchChange,
  onRefresh,
}: AdminShellProps) {
  const t = useTranslations("admin");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isAr = locale === "ar";

  const [session, setSession] = useState<AdminSession | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [walkInOpen, setWalkInOpen] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as AdminSession;
        if (parsed && (parsed.role === "super_admin" || parsed.role === "clinic_admin")) {
          setSession(parsed);
        }
      }
    } catch {
      sessionStorage.removeItem(SESSION_KEY);
    } finally {
      setCheckingAuth(false);
    }
  }, []);

  // Enforce clinic isolation for clinic_admin users
  useEffect(() => {
    if (!session || session.role !== "clinic_admin" || !session.allowedClinic) return;
    if (pathname.endsWith("/dashboard/settings")) {
      router.replace(`/${locale}/dashboard?clinic=${session.allowedClinic}`);
      return;
    }
    if (clinic.slug !== session.allowedClinic) {
      router.replace(`${pathname}?clinic=${session.allowedClinic}`);
    }
  }, [session, clinic.slug, pathname, locale, router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok || !data.session) {
        setAuthError(data.error || "Invalid email or password.");
        return;
      }
      const nextSession = data.session as AdminSession;
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
      setSession(nextSession);

      if (
        nextSession.role === "clinic_admin" &&
        nextSession.allowedClinic &&
        clinic.slug !== nextSession.allowedClinic
      ) {
        router.replace(`/${locale}/dashboard?clinic=${nextSession.allowedClinic}`);
      }
    } catch {
      setAuthError("Unable to sign in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setSession(null);
    setEmail("");
    setPassword("");
  };

  const isSuperAdmin = session?.role === "super_admin";
  const clinicQuery = `?clinic=${clinic.slug}`;

  const switchClinic = (slug: string) => {
    if (!isSuperAdmin) return;
    setMobileSidebarOpen(false);
    router.push(`${pathname}?clinic=${slug}`);
  };

  const toggleLocale = () => {
    const nextLocale = isAr ? "en" : "ar";
    const segments = pathname.split("/");
    segments[1] = nextLocale;
    const nextPath = segments.join("/") || `/${nextLocale}/dashboard`;
    const qs = searchParams.toString();
    router.push(qs ? `${nextPath}?${qs}` : nextPath);
  };

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#0D9488] border-t-transparent" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC] p-4">
        <div className="w-full max-w-md rounded-xl border border-[#E2E8F0] bg-white p-8 shadow-floating">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#00685F] text-white">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-display text-xl font-bold text-[#0F172A]">
                {t("login.title")}
              </h1>
              <p className="text-xs font-semibold text-[#0D9488]">
                {isAr ? clinic.name.ar : clinic.name.en}
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm text-[#475569]">{t("login.subtitle")}</p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#475569]">
                {t("login.email")}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="clinic@dentaflow.sa"
                className="mt-1 w-full rounded-md border border-[#CBD5E1] px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#475569]">
                {t("login.password")}
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="mt-1 w-full rounded-md border border-[#CBD5E1] px-3.5 py-2.5 text-sm focus:border-[#0D9488] focus:outline-none"
              />
            </div>

            {authError && (
              <p className="rounded-md bg-[#FEF2F2] px-3 py-2 text-xs font-medium text-[#BA1A1A]">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-md bg-[#00685F] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0D9488] disabled:opacity-60"
            >
              {submitting ? "..." : t("login.signIn")}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Prevent flashing wrong clinic while redirect runs
  if (
    session.role === "clinic_admin" &&
    session.allowedClinic &&
    clinic.slug !== session.allowedClinic
  ) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#0D9488] border-t-transparent" />
      </div>
    );
  }

  const allNavItems = [
    { href: `/${locale}/dashboard`, label: t("nav.overview"), icon: LayoutDashboard, superOnly: false },
    { href: `/${locale}/dashboard/funnel`, label: t("nav.funnel"), icon: Kanban, superOnly: false },
    { href: `/${locale}/dashboard/appointments`, label: t("nav.appointments"), icon: CalendarDays, superOnly: false },
    { href: `/${locale}/dashboard/patients`, label: t("nav.patients"), icon: Users, superOnly: false },
    { href: `/${locale}/dashboard/recalls`, label: t("nav.recalls"), icon: BellRing, superOnly: false },
    { href: `/${locale}/dashboard/settings`, label: t("nav.settings"), icon: Settings, superOnly: true },
  ];

  const navItems = allNavItems.filter((item) => !item.superOnly || isSuperAdmin);

  const SidebarContent = (
    <>
      <div>
        <div className="border-b border-[#E2E8F0] p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-[#00685F] text-white">
                <Stethoscope className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-[#0F172A]">
                  {t("brand")}
                </p>
                <p className="text-[11px] font-medium text-[#0D9488]">
                  {t("crmSubtitle")}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              aria-label="Close sidebar"
              className="rounded-md p-1.5 text-[#64748B] hover:bg-[#F1F5F9] lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Super Admin sees Multi-Clinic Selector; Clinic Admin sees only their own Clinic Badge */}
          {isSuperAdmin ? (
            <select
              value={clinic.slug}
              onChange={(e) => switchClinic(e.target.value)}
              className="mt-4 w-full rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0F172A] focus:border-[#0D9488] focus:outline-none"
            >
              {ALL_CLINIC_PRESETS.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {isAr ? c.shortName.ar : c.shortName.en} ({isAr ? c.district.ar : c.district.en})
                </option>
              ))}
            </select>
          ) : (
            <div className="mt-4 rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
              <p className="text-xs font-bold text-[#0F172A]">
                {isAr ? clinic.shortName.ar : clinic.shortName.en}
              </p>
              <p className="text-[11px] text-[#0D9488]">
                {isAr ? clinic.district.ar : clinic.district.en}
              </p>
            </div>
          )}
        </div>

        <nav className="space-y-1 p-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={`${item.href}${clinicQuery}`}
                onClick={() => setMobileSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-[#E6F4F0] font-semibold text-[#00685F]"
                    : "text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? "text-[#00685F]" : "text-[#64748B]"}`} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 border-t border-[#E2E8F0] p-4">
        <Link
          href={`/${locale}${clinicQuery}`}
          onClick={() => setMobileSidebarOpen(false)}
          className="flex items-center justify-between rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#0D9488]"
        >
          <span>{t("viewPublicSite")}</span>
          <ExternalLink className="h-3.5 w-3.5 text-[#0D9488]" />
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs font-medium text-[#64748B] hover:bg-[#FEF2F2] hover:text-[#BA1A1A]"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span>{t("logout")}</span>
        </button>
      </div>
    </>
  );

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col justify-between border-e border-[#E2E8F0] bg-white lg:flex">
        {SidebarContent}
      </aside>

      {/* Mobile Slide-Over Sidebar Drawer */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 z-50 flex bg-[#0F172A]/50 backdrop-blur-sm lg:hidden"
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-72 max-w-[85vw] flex-col justify-between bg-white shadow-floating"
          >
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-2 border-b border-[#E2E8F0] bg-white px-3 sm:px-6">
          <div className="flex min-w-0 flex-1 items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open admin menu"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-[#F1F5F9] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <div className="relative min-w-0 flex-1 max-w-md">
              <Search className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange?.(e.target.value)}
                placeholder={t("searchPlaceholder")}
                className="w-full rounded-md border border-[#E2E8F0] bg-[#F8FAFC] py-2 ps-9 pe-3 text-xs sm:text-sm text-[#0F172A] focus:border-[#0D9488] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] hover:border-[#0D9488]"
            >
              <Globe className="h-3.5 w-3.5 text-[#0D9488]" />
              <span>{isAr ? "EN" : "العربية"}</span>
            </button>

            <button
              type="button"
              onClick={() => setWalkInOpen(true)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-[#00685F] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0D9488]"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">{t("newWalkIn")}</span>
              <span className="sm:hidden">{isAr ? "حجز" : "Add"}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>

      <WalkInModal
        open={walkInOpen}
        onClose={() => setWalkInOpen(false)}
        clinic={clinic}
        locale={locale}
        onCreated={() => {
          setWalkInOpen(false);
          onRefresh?.();
        }}
      />
    </div>
  );
}
