"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  AppointmentRecord,
  ChatLeadRecord,
  PatientRecord,
} from "@/lib/supabase/types";

export function useClinicDashboard(clinicSlug: string) {
  const [patients, setPatients] = useState<PatientRecord[]>([]);
  const [appointments, setAppointments] = useState<AppointmentRecord[]>([]);
  const [chatLeads, setChatLeads] = useState<ChatLeadRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/appointments?mode=dashboard&clinicSlug=${clinicSlug}`
      );
      const data = await res.json();
      setPatients(data.patients ?? []);
      setAppointments(data.appointments ?? []);
      setChatLeads(data.chatLeads ?? []);
    } finally {
      setLoading(false);
    }
  }, [clinicSlug]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { patients, appointments, chatLeads, loading, refresh };
}
