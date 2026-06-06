"use client";

import { useMemo, useState } from "react";
import type { BookingState, GuidedStage, Specialty } from "@/lib/types";

export function useStage() {
  const [stage, setStage] = useState<GuidedStage>("welcome");
  const [booking, setBooking] = useState<BookingState>({});
  const [selectedConcern, setSelectedConcern] = useState<string>("");

  const updateBooking = (patch: Partial<BookingState>) => {
    setBooking((current) => ({ ...current, ...patch }));
  };

  const resetGuidedFlow = () => {
    setStage("intent");
    setBooking({});
    setSelectedConcern("");
  };

  const selectSpecialty = (specialty: Specialty) => {
    updateBooking({ specialty });
    setStage("booking_doctor");
  };

  const value = useMemo(
    () => ({
      stage,
      setStage,
      booking,
      updateBooking,
      resetGuidedFlow,
      selectSpecialty,
      selectedConcern,
      setSelectedConcern
    }),
    [booking, selectedConcern, stage]
  );

  return value;
}
