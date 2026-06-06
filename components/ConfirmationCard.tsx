"use client";

import { motion } from "framer-motion";
import { Check, RotateCcw } from "lucide-react";
import { clinicData } from "@/lib/clinicData";
import type { BookingState } from "@/lib/types";

interface ConfirmationCardProps {
  booking: BookingState;
  onConfirm: () => void;
  onReschedule: () => void;
}

export function ConfirmationCard({ booking, onConfirm, onReschedule }: ConfirmationCardProps) {
  const doctor = clinicData.doctors.find((item) => item.id === booking.doctorId);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="rounded-2xl border border-[#BBF7D0] bg-white p-6 shadow-sm"
    >
      <div className="flex items-center gap-4">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-[#DCFCE7] text-[var(--accent-success)]">
          <motion.svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <motion.path
              d="M5 12.5L10 17L19 7"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            />
          </motion.svg>
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">Appointment Confirmed</h3>
          <p className="text-xs text-[var(--text-secondary)]">Your request is ready for reception follow-up.</p>
        </div>
      </div>
      <div className="mt-6 grid gap-4 rounded-xl bg-[var(--bg-surface-2)] p-4 sm:grid-cols-2">
        {[
          ["Doctor", `${doctor?.name ?? "Selected doctor"} - ${doctor?.specialty ?? booking.specialty}`],
          ["Date", booking.date ?? "Selected date"],
          ["Time", booking.time ?? "Selected time"],
          ["Patient", `${booking.patientName} - ${booking.phone}`]
        ].map(([label, value]) => (
          <div key={label}>
            <p className="text-[11px] uppercase tracking-[0.02em] text-[var(--text-tertiary)]">{label}</p>
            <p className="mt-1 text-[13px] font-medium text-[var(--text-primary)]">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <button
          onClick={onConfirm}
          className="flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 text-sm font-medium text-white hover:bg-[#1a5fd4]"
        >
          <Check size={16} /> Add to Calendar
        </button>
        <button
          onClick={onReschedule}
          className="flex h-10 flex-1 items-center justify-center gap-2 rounded-lg border border-[var(--border)] px-4 text-sm text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)]"
        >
          <RotateCcw size={16} /> Reschedule
        </button>
      </div>
    </motion.div>
  );
}
