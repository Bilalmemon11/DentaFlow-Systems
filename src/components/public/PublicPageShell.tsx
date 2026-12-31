"use client";

import { useState, type ReactNode } from "react";
import type { ClinicPreset } from "@/config/types";
import { Navbar } from "./Navbar";
import { InsuranceAndFooter } from "./InsuranceAndFooter";
import { BookingModal } from "./BookingModal";
import { ChatWidget } from "../chatbot/ChatWidget";

interface PublicPageShellProps {
  clinic: ClinicPreset;
  locale: "en" | "ar";
  children: (actions: {
    openBooking: (opts?: { serviceId?: string; doctorId?: string; time?: string }) => void;
    openChat: () => void;
  }) => ReactNode;
}

export function PublicPageShell({
  clinic,
  locale,
  children,
}: PublicPageShellProps) {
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
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      <Navbar clinic={clinic} locale={locale} onOpenBooking={() => openBooking()} />
      <main className="flex-1">
        {children({ openBooking, openChat: () => setChatOpen(true) })}
      </main>
      <InsuranceAndFooter clinic={clinic} locale={locale} />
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
