# DentaFlow AI — Riyadh Dental Clinic Suite

White-label, bilingual (**English LTR** & **Arabic RTL**) Dental Clinic Website, **Gemini 2.5 Flash AI Appointment Chatbot**, **Patient CRM**, and **Automated 24h/2h & 6-Month Recall Engine** built on a **$0/mo cloud architecture**.

---

## Multi-Clinic White-Label Presets

One codebase + one Supabase project powers 3 Riyadh dental clinics via `NEXT_PUBLIC_CLINIC_SLUG`:

| Clinic Slug | Clinic Name | Riyadh District |
| --- | --- | --- |
| `alpha-clinic` | **Alpha Dental Clinic** | Al Muruj, Riyadh |
| `dent-care` | **Dent Care Clinic** (`مجمع عيادات دنت كير لطب الأسنان`) | Al Olaya, Riyadh |
| `riyadh-specialized` | **Riyadh Specialized Dental Center** (`مركز طب الأسنان التخصصي بالرياض`) | Ishbiliyah, Riyadh |

---

## Tech Stack

- **Frontend & API:** Next.js 15 (App Router), TypeScript, Tailwind CSS
- **Localization & RTL:** `next-intl` (`/en` LTR & `/ar` RTL) with `Red Hat Display`, `Instrument Sans`, and `Cairo`
- **Database & Auth:** Supabase PostgreSQL (`clinic_id` isolation + RLS policies + double-booking prevention)
- **AI Chatbot:** Vercel AI SDK + Google Gemini (`gemini-2.5-flash`) with 4 live database tools (`getClinicInfo`, `checkAvailableSlots`, `bookAppointment`, `manageExistingBooking`)
- **Reminders & Recalls:** Vercel Cron (`/api/cron/reminders`) + bilingual WhatsApp deep-links

---

## Pages & Routes

- **Public Website (`/[locale]`):** Hero with live evening slots, About preview, Treatments (SAR pricing), Doctors, Gallery preview, Customer Reviews preview, Contact & Google Map preview, and 4-step 30-second Booking Modal
- **Dedicated Pages:** `/[locale]/about`, `/[locale]/reviews`, `/[locale]/gallery` (with photo upload), `/[locale]/contact` (with Google Maps & weekly hours)
- **Admin CRM (`/[locale]/dashboard`):** 1-Click Demo Admin Login, Executive KPIs, 5-column Kanban Funnel (`/funnel`), Doctor Schedule (`/appointments`), Patient CRM & Clinical Notes Drawer (`/patients`), 24h/2h & 6-Month Recall Queue (`/recalls`), and White-Label Settings (`/settings`)

---

## Quick Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Supabase:**
   - Run `supabase/migrations/001_initial_schema.sql` in the Supabase SQL Editor.
   - Run `supabase/seed.sql` to seed the 3 clinics, doctors, services, 20 Saudi patient profiles, and appointments.

3. **Environment Variables (`.env.local` / Vercel):**
   ```env
   NEXT_PUBLIC_CLINIC_SLUG=alpha-clinic
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   GOOGLE_GENERATIVE_AI_API_KEY=your-gemini-api-key
   CRON_SECRET=your-cron-secret
   ```

4. **Run locally:**
   ```bash
   npm run dev
   ```

---

## Deploying 3 Clinic Links on Vercel

Import this GitHub repository **3 times** in Vercel and set a different `NEXT_PUBLIC_CLINIC_SLUG` per deployment:
1. `alpha-clinic` → e.g. `alpha-dental-riyadh.vercel.app`
2. `dent-care` → e.g. `dentcare-olaya.vercel.app`
3. `riyadh-specialized` → e.g. `riyadh-specialized.vercel.app`
