"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Star } from "lucide-react";
import type { Doctor } from "@/lib/types";

interface DoctorCardProps {
  doctor: Doctor;
  index?: number;
  compact?: boolean;
  onBook?: (doctor: Doctor) => void;
}

export function DoctorCard({ doctor, index = 0, compact = false, onBook }: DoctorCardProps) {
  const initials = doctor.name
    .replace("Dr. ", "")
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06, duration: 0.18, ease: "easeOut" }}
      className="rounded-xl border border-[var(--border)] bg-white p-4 shadow-sm"
    >
      <div className="flex items-start gap-3">
        <div
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-semibold text-white"
          style={{ backgroundColor: doctor.avatar_color }}
        >
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="truncate text-sm font-semibold text-[var(--text-primary)]">{doctor.name}</h3>
              <p className="text-xs text-[var(--text-secondary)]">{doctor.specialty}</p>
            </div>
            <span className={`text-xs ${doctor.status === "Available" ? "text-[var(--accent-success)]" : "text-[var(--accent-warning)]"}`}>{doctor.status}</span>
          </div>
          {!compact ? (
            <>
              <div className="mt-3 flex items-center gap-3 text-xs text-[var(--text-secondary)]">
                <span className="flex items-center gap-1">
                  <Star size={13} className="fill-[#F59E0B] text-[#F59E0B]" />
                  {doctor.rating}
                </span>
                <span>{doctor.patient_count}+ patients</span>
              </div>
              <p className="mt-3 text-xs leading-5 text-[var(--text-secondary)]">{doctor.bio_one_liner}</p>
              <div className="mt-3 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <CalendarDays size={14} className="text-[var(--accent-primary)]" />
                {doctor.available_days.slice(0, 3).join(", ")}
              </div>
              <div className="mt-4 flex gap-2">
                <button className="h-8 flex-1 rounded-lg border border-[var(--border)] px-3 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)]">
                  View Profile
                </button>
                <button
                  onClick={() => onBook?.(doctor)}
                  className="flex h-8 flex-1 items-center justify-center gap-1 rounded-lg bg-[var(--accent-primary)] px-3 text-xs font-medium text-white hover:bg-[#1a5fd4]"
                >
                  Book Now <ArrowRight size={13} />
                </button>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}
