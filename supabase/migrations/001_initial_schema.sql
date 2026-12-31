-- DentaFlow AI — Riyadh Dental Clinic Suite
-- Multi-Clinic PostgreSQL Schema with Row Level Security (RLS)

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Clinics (White-Label Tenants)
CREATE TABLE IF NOT EXISTS clinics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name_en TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  district TEXT NOT NULL,
  phone TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  primary_color TEXT NOT NULL DEFAULT '#00685F',
  config_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Doctors
CREATE TABLE IF NOT EXISTS doctors (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
  name_en TEXT NOT NULL,
  name_ar TEXT NOT NULL,
  specialty_en TEXT NOT NULL,
  specialty_ar TEXT NOT NULL,
  working_days INT[] NOT NULL DEFAULT '{0,1,2,3,4,6}',
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Services
CREATE TABLE IF NOT EXISTS services (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
  slug TEXT NOT NULL,
  title_en TEXT NOT NULL,
  title_ar TEXT NOT NULL,
  duration_mins INT NOT NULL DEFAULT 45,
  price_from_sar NUMERIC(10, 2) NOT NULL,
  recall_months INT NOT NULL DEFAULT 6,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (clinic_id, slug)
);

-- 4. Patients (CRM)
CREATE TABLE IF NOT EXISTS patients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  phone_ksa TEXT NOT NULL,
  preferred_lang TEXT NOT NULL DEFAULT 'ar' CHECK (preferred_lang IN ('en', 'ar')),
  last_visit_date DATE,
  next_recall_date DATE,
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (clinic_id, phone_ksa)
);

-- 5. Appointments
CREATE TABLE IF NOT EXISTS appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
  patient_id UUID NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
  doctor_id UUID NOT NULL REFERENCES doctors(id) ON DELETE CASCADE,
  service_id UUID NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  booking_ref TEXT NOT NULL,
  appointment_date DATE NOT NULL,
  start_time TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'booked' CHECK (
    status IN ('new_lead', 'booked', 'reminder_sent', 'completed', 'due_recall', 'cancelled', 'no_show')
  ),
  source TEXT NOT NULL DEFAULT 'web_modal' CHECK (
    source IN ('web_modal', 'ai_chatbot', 'walk_in', 'whatsapp')
  ),
  reminder_24h_sent BOOLEAN NOT NULL DEFAULT FALSE,
  reminder_2h_sent BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Prevent double-booking the same doctor at the same date & time unless cancelled
CREATE UNIQUE INDEX IF NOT EXISTS idx_appointments_no_double_book
  ON appointments (clinic_id, doctor_id, appointment_date, start_time)
  WHERE status <> 'cancelled';

-- 6. AI Chat Leads
CREATE TABLE IF NOT EXISTS chat_leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clinic_id UUID NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
  visitor_name TEXT,
  phone_ksa TEXT,
  inquiry_summary TEXT NOT NULL,
  detected_lang TEXT NOT NULL DEFAULT 'en' CHECK (detected_lang IN ('en', 'ar')),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'qualified', 'booked', 'closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Performance Indexes
CREATE INDEX IF NOT EXISTS idx_doctors_clinic ON doctors (clinic_id);
CREATE INDEX IF NOT EXISTS idx_services_clinic ON services (clinic_id);
CREATE INDEX IF NOT EXISTS idx_patients_clinic_phone ON patients (clinic_id, phone_ksa);
CREATE INDEX IF NOT EXISTS idx_patients_recall ON patients (clinic_id, next_recall_date);
CREATE INDEX IF NOT EXISTS idx_appointments_clinic_date ON appointments (clinic_id, appointment_date);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointments (clinic_id, status);
CREATE INDEX IF NOT EXISTS idx_chat_leads_clinic ON chat_leads (clinic_id, created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE clinics ENABLE ROW LEVEL SECURITY;
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_leads ENABLE ROW LEVEL SECURITY;

-- Public read policies for clinic catalog (clinics, doctors, services)
CREATE POLICY "Public read clinics" ON clinics FOR SELECT USING (true);
CREATE POLICY "Public read doctors" ON doctors FOR SELECT USING (true);
CREATE POLICY "Public read services" ON services FOR SELECT USING (true);

-- Authenticated admin policies (service_role bypasses RLS for server API routes)
CREATE POLICY "Authenticated manage patients" ON patients
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Authenticated manage appointments" ON appointments
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Authenticated manage chat_leads" ON chat_leads
  FOR ALL TO authenticated USING (true) WITH CHECK (true);
