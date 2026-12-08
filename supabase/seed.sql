-- DentaFlow AI — Multi-Clinic Seed Data (3 Riyadh Clinics, 20 Saudi Patients, 25 Appointments, Overdue Recalls)

INSERT INTO clinics (id, slug, name_en, name_ar, district, phone, whatsapp, primary_color, config_json)
VALUES
  ('11111111-1111-4111-8111-111111111111', 'alpha-clinic', 'Alpha Dental Clinic', 'عيادة ألفا لطب الأسنان', 'Al Muruj, Riyadh', '+966 11 456 7890', '+966501234567', '#00685F', '{"insurance":["Bupa Arabia","Tawuniya","Medgulf"]}'),
  ('22222222-2222-4222-8222-222222222222', 'dent-care', 'Dent Care Clinic', 'مجمع عيادات دنت كير لطب الأسنان', 'Al Olaya, Riyadh', '+966 11 293 4400', '+966552345678', '#00685F', '{"insurance":["Bupa Arabia","Tawuniya","Medgulf"]}'),
  ('33333333-3333-4333-8333-333333333333', 'riyadh-specialized', 'Riyadh Specialized Dental Center', 'مركز طب الأسنان التخصصي بالرياض', 'Ishbiliyah, Riyadh', '+966 11 248 9900', '+966543456789', '#00685F', '{"insurance":["Bupa Arabia","Tawuniya","Medgulf"]}')
ON CONFLICT (slug) DO NOTHING;

-- Doctors for Alpha Clinic
INSERT INTO doctors (id, clinic_id, name_en, name_ar, specialty_en, specialty_ar, working_days)
VALUES
  ('11111111-aaaa-4111-8111-000000000001', '11111111-1111-4111-8111-111111111111', 'Dr. Tariq Al-Mansoor', 'د. طارق المنصور', 'Consultant Implantologist & Prosthodontics', 'استشاري زراعة وتجميل الأسنان', '{0,1,2,3,4,6}'),
  ('11111111-aaaa-4111-8111-000000000002', '11111111-1111-4111-8111-111111111111', 'Dr. Noura Al-Saud', 'د. نورة آل سعود', 'Cosmetic Dentistry & Hollywood Smile', 'أخصائية تجميل الأسنان وابتسامة هوليوود', '{0,1,2,3,4,6}'),
  ('11111111-aaaa-4111-8111-000000000003', '11111111-1111-4111-8111-111111111111', 'Dr. Faisal Al-Harbi', 'د. فيصل الحربي', 'Orthodontics & Invisalign Specialist', 'أخصائي تقويم الأسنان والإنفزلاين', '{0,1,2,3,4}'),
  -- Dent Care Clinic
  ('22222222-aaaa-4222-8222-000000000001', '22222222-2222-4222-8222-222222222222', 'Dr. Khalid Al-Otaibi', 'د. خالد العتيبي', 'Restorative & Implant Consultant', 'استشاري التركيبات وزراعة الأسنان', '{0,1,2,3,4,6}'),
  ('22222222-aaaa-4222-8222-000000000002', '22222222-2222-4222-8222-222222222222', 'Dr. Sara Al-Ghamdi', 'د. سارة الغامدي', 'Veneers & Smile Design Specialist', 'أخصائية العدسات وتصميم الابتسامة', '{0,1,2,3,4,6}'),
  ('22222222-aaaa-4222-8222-000000000003', '22222222-2222-4222-8222-222222222222', 'Dr. Omar Al-Zahrani', 'د. عمر الزهراني', 'Endodontics & Laser Specialist', 'أخصائي علاج الجذور والليزر', '{0,1,2,3,4}'),
  -- Riyadh Specialized
  ('33333333-aaaa-4333-8333-000000000001', '33333333-3333-4333-8333-333333333333', 'Dr. Abdullah Al-Qahtani', 'د. عبدالله القحطاني', 'Oral Surgery & Dental Implants', 'استشاري جراحة الفم وزراعة الأسنان', '{0,1,2,3,4,6}'),
  ('33333333-aaaa-4333-8333-000000000002', '33333333-3333-4333-8333-333333333333', 'Dr. Maha Al-Dosari', 'د. مها الدوسري', 'Aesthetic & Restorative Dentistry', 'أخصائية تجميل وترميم الأسنان', '{0,1,2,3,4,6}'),
  ('33333333-aaaa-4333-8333-000000000003', '33333333-3333-4333-8333-333333333333', 'Dr. Yasser Al-Mutairi', 'د. ياسر المطيري', 'Orthodontics & Pediatric Dentistry', 'أخصائي التقويم وطب أسنان الأطفال', '{0,1,2,3,4}')
ON CONFLICT DO NOTHING;

-- Services for Alpha Clinic (and Dent Care + Riyadh Specialized)
INSERT INTO services (id, clinic_id, slug, title_en, title_ar, duration_mins, price_from_sar, recall_months)
VALUES
  ('11111111-bbbb-4111-8111-000000000001', '11111111-1111-4111-8111-111111111111', 'dental-implants', 'Dental Implants', 'زراعة الأسنان', 60, 3500, 6),
  ('11111111-bbbb-4111-8111-000000000002', '11111111-1111-4111-8111-111111111111', 'hollywood-smile', 'Hollywood Smile', 'ابتسامة هوليوود', 45, 950, 6),
  ('11111111-bbbb-4111-8111-000000000003', '11111111-1111-4111-8111-111111111111', 'orthodontics', 'Invisalign & Braces', 'تقويم الأسنان', 45, 4500, 6),
  ('11111111-bbbb-4111-8111-000000000004', '11111111-1111-4111-8111-111111111111', 'root-canal', 'Root Canal', 'علاج العصب', 45, 650, 6),
  ('11111111-bbbb-4111-8111-000000000005', '11111111-1111-4111-8111-111111111111', 'teeth-whitening', 'Laser Whitening', 'تبييض الأسنان بالليزر', 45, 750, 6),
  ('11111111-bbbb-4111-8111-000000000006', '11111111-1111-4111-8111-111111111111', 'pediatric-dentistry', 'Pediatric Care', 'طب أسنان الأطفال', 30, 250, 6),
  ('22222222-bbbb-4222-8222-000000000001', '22222222-2222-4222-8222-222222222222', 'dental-implants', 'Dental Implants', 'زراعة الأسنان', 60, 3800, 6),
  ('22222222-bbbb-4222-8222-000000000002', '22222222-2222-4222-8222-222222222222', 'hollywood-smile', 'Hollywood Smile', 'ابتسامة هوليوود', 45, 1050, 6),
  ('33333333-bbbb-4333-8333-000000000001', '33333333-3333-4333-8333-333333333333', 'dental-implants', 'Dental Implants', 'زراعة الأسنان', 60, 3200, 6),
  ('33333333-bbbb-4333-8333-000000000002', '33333333-3333-4333-8333-333333333333', 'hollywood-smile', 'Hollywood Smile', 'ابتسامة هوليوود', 45, 900, 6)
ON CONFLICT DO NOTHING;

-- 20 Realistic Saudi Patient Profiles (distributed across the 3 Riyadh clinics, including overdue 6-month recalls)
INSERT INTO patients (id, clinic_id, full_name, phone_ksa, preferred_lang, last_visit_date, next_recall_date, notes)
VALUES
  ('aaaaaaaa-0001-4000-8000-000000000001', '11111111-1111-4111-8111-111111111111', 'Noura Al-Otaibi', '+966501112233', 'ar', CURRENT_DATE - INTERVAL '195 days', CURRENT_DATE - INTERVAL '15 days', 'Bupa Arabia VIP. Completed E-max veneers consultation; due for 6-month hygiene & polish.'),
  ('aaaaaaaa-0001-4000-8000-000000000002', '11111111-1111-4111-8111-111111111111', 'Abdullah Al-Harbi', '+966552223344', 'ar', CURRENT_DATE - INTERVAL '182 days', CURRENT_DATE - INTERVAL '2 days', 'Lower molar implant #36 healing well. Needs 6-month CBCT check.'),
  ('aaaaaaaa-0001-4000-8000-000000000003', '11111111-1111-4111-8111-111111111111', 'Reem Al-Dosari', '+966543334455', 'en', CURRENT_DATE - INTERVAL '210 days', CURRENT_DATE - INTERVAL '30 days', 'Tawuniya Gold. Prefers evening slots after 5 PM.'),
  ('aaaaaaaa-0001-4000-8000-000000000004', '11111111-1111-4111-8111-111111111111', 'Fahad Al-Mutairi', '+966504445566', 'ar', CURRENT_DATE - INTERVAL '10 days', CURRENT_DATE + INTERVAL '170 days', 'Booked via AI Chatbot for Invisalign scan.'),
  ('aaaaaaaa-0001-4000-8000-000000000005', '11111111-1111-4111-8111-111111111111', 'Sara Al-Zahrani', '+966565556677', 'en', CURRENT_DATE - INTERVAL '190 days', CURRENT_DATE - INTERVAL '10 days', 'Zoom laser whitening done; overdue for sensitivity & hygiene check.'),
  ('aaaaaaaa-0001-4000-8000-000000000006', '11111111-1111-4111-8111-111111111111', 'Omar Al-Ghamdi', '+966536667788', 'ar', CURRENT_DATE - INTERVAL '3 days', CURRENT_DATE + INTERVAL '177 days', 'Root canal #14 completed pain-free.'),
  ('aaaaaaaa-0001-4000-8000-000000000007', '11111111-1111-4111-8111-111111111111', 'Lama Al-Shammari', '+966507778899', 'ar', CURRENT_DATE - INTERVAL '200 days', CURRENT_DATE - INTERVAL '20 days', 'Pediatric checkup for son Turki (age 7).'),
  ('aaaaaaaa-0001-4000-8000-000000000008', '11111111-1111-4111-8111-111111111111', 'Yasser Al-Subaie', '+966558889900', 'en', CURRENT_DATE - INTERVAL '15 days', CURRENT_DATE + INTERVAL '165 days', 'Medgulf insurance verified.'),
  ('aaaaaaaa-0001-4000-8000-000000000009', '11111111-1111-4111-8111-111111111111', 'Maha Al-Anazi', '+966549990011', 'ar', CURRENT_DATE - INTERVAL '185 days', CURRENT_DATE - INTERVAL '5 days', 'Interested in 8 upper E-max veneers.'),
  ('aaaaaaaa-0001-4000-8000-000000000010', '11111111-1111-4111-8111-111111111111', 'Khalid Al-Qahtani', '+966501010202', 'ar', NULL, CURRENT_DATE + INTERVAL '180 days', 'New AI Chatbot lead asking about implant pricing.'),
  ('aaaaaaaa-0001-4000-8000-000000000011', '11111111-1111-4111-8111-111111111111', 'Huda Al-Shehri', '+966552020303', 'en', CURRENT_DATE - INTERVAL '220 days', CURRENT_DATE - INTERVAL '40 days', 'Overdue 6-month recall. Prefers female doctor.'),
  ('aaaaaaaa-0001-4000-8000-000000000012', '11111111-1111-4111-8111-111111111111', 'Turki Al-Rashed', '+966543030404', 'ar', CURRENT_DATE - INTERVAL '5 days', CURRENT_DATE + INTERVAL '175 days', 'Walk-in emergency root canal triage.'),
  -- Dent Care Clinic patients
  ('aaaaaaaa-0002-4000-8000-000000000013', '22222222-2222-4222-8222-222222222222', 'Bandar Al-Sulaiman', '+966504040505', 'ar', CURRENT_DATE - INTERVAL '188 days', CURRENT_DATE - INTERVAL '8 days', 'Al Olaya corporate client (Bupa).'),
  ('aaaaaaaa-0002-4000-8000-000000000014', '22222222-2222-4222-8222-222222222222', 'Amira Al-Juhani', '+966555050606', 'en', CURRENT_DATE - INTERVAL '192 days', CURRENT_DATE - INTERVAL '12 days', 'Hollywood Smile 6-month maintenance.'),
  ('aaaaaaaa-0002-4000-8000-000000000015', '22222222-2222-4222-8222-222222222222', 'Sultan Al-Dossary', '+966566060707', 'ar', CURRENT_DATE - INTERVAL '2 days', CURRENT_DATE + INTERVAL '178 days', 'Implant consultation scheduled.'),
  ('aaaaaaaa-0002-4000-8000-000000000016', '22222222-2222-4222-8222-222222222222', 'Nouf Al-Bishi', '+966507070808', 'ar', CURRENT_DATE - INTERVAL '205 days', CURRENT_DATE - INTERVAL '25 days', 'Due for scaling and polishing.'),
  -- Riyadh Specialized patients
  ('aaaaaaaa-0003-4000-8000-000000000017', '33333333-3333-4333-8333-333333333333', 'Meshal Al-Asmari', '+966548080909', 'ar', CURRENT_DATE - INTERVAL '190 days', CURRENT_DATE - INTERVAL '10 days', 'Ishbiliyah resident, prefers 7 PM slots.'),
  ('aaaaaaaa-0003-4000-8000-000000000018', '33333333-3333-4333-8333-333333333333', 'Wafa Al-Harthy', '+966559091010', 'en', CURRENT_DATE - INTERVAL '181 days', CURRENT_DATE - INTERVAL '1 day', 'Tawuniya family plan.'),
  ('aaaaaaaa-0003-4000-8000-000000000019', '33333333-3333-4333-8333-333333333333', 'Rayan Al-Malki', '+966501122334', 'ar', CURRENT_DATE - INTERVAL '4 days', CURRENT_DATE + INTERVAL '176 days', 'Booked braces adjustment.'),
  ('aaaaaaaa-0003-4000-8000-000000000020', '33333333-3333-4333-8333-333333333333', 'Dalal Al-Amri', '+966532233445', 'en', CURRENT_DATE - INTERVAL '215 days', CURRENT_DATE - INTERVAL '35 days', 'Overdue 6-month recall.')
ON CONFLICT DO NOTHING;
