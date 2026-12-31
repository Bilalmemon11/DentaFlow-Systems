"use client";

import { useState } from "react";
import type { ClinicPreset } from "@/config/types";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { TreatmentsGrid } from "./TreatmentsGrid";
import { DoctorsSection } from "./DoctorsSection";
import { InsuranceAndFooter } from "./InsuranceAndFooter";
import { BookingModal } from "./BookingModal";
import { ChatWidget } from "../chatbot/ChatWidget";
import {
  AboutPreviewSection,
  ContactMapPreviewSection,
  GalleryPreviewSection,
  ReviewsPreviewSection,
} from "./HomeShowcaseSections";

interface PublicClinicPageProps {
  clinic: ClinicPreset;
  locale: "en" | "ar";
}

export function PublicClinicPage({ clinic, locale }: PublicClinicPageProps) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>();
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | undefined>();
  const [selectedTime, setSelectedTime] = useState<string | undefined>();
  const [chatOpen, setChatOpen] = useState(false);

  const openBooking = (opts?: {
    serviceId?: string;
    doctorId?: string;
    time?: string;
  }) => {
    setSelectedServiceId(opts?.serviceId);
    setSelectedDoctorId(opts?.doctorId);
    setSelectedTime(opts?.time);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar
        clinic={clinic}
        locale={locale}
        onOpenBooking={() => openBooking()}
      />
      <main>
        <HeroSection
          clinic={clinic}
          locale={locale}
          onOpenBooking={(time) => openBooking({ time })}
          onOpenChat={() => setChatOpen(true)}
        />
        <AboutPreviewSection clinic={clinic} locale={locale} />
        <TreatmentsGrid
          clinic={clinic}
          locale={locale}
          onBookService={(serviceId) => openBooking({ serviceId })}
          onAskAiAboutService={() => setChatOpen(true)}
        />
        <DoctorsSection
          clinic={clinic}
          locale={locale}
          onBookDoctor={(doctorId) => openBooking({ doctorId })}
        />
        <GalleryPreviewSection clinic={clinic} locale={locale} />
        <ReviewsPreviewSection clinic={clinic} locale={locale} />
        <ContactMapPreviewSection clinic={clinic} locale={locale} />
        <InsuranceAndFooter clinic={clinic} locale={locale} />
      </main>

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        clinic={clinic}
        locale={locale}
        initialServiceId={selectedServiceId}
        initialDoctorId={selectedDoctorId}
        initialTime={selectedTime}
      />

      <ChatWidget
        clinic={clinic}
        locale={locale}
        open={chatOpen}
        onToggle={setChatOpen}
        onBookSlot={(time) => {
          setChatOpen(false);
          openBooking({ time });
        }}
      />
    </div>
  );
}
