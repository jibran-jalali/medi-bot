"use client";

import { motion } from "framer-motion";
import { clinicData } from "@/lib/clinicData";
import type { Doctor, Specialty } from "@/lib/types";
import { DoctorCard } from "@/components/DoctorCard";

interface DoctorFinderProps {
  selectedConcern: string;
  setSelectedConcern: (concern: string) => void;
  onUserMessage: (content: string) => void;
  onBotMessage: (content: string) => void;
  onBook: (doctor: Doctor) => void;
}

const concernMap: Record<string, Specialty | "Other"> = {
  Skin: "Dermatology",
  Heart: "Cardiology",
  "Child Health": "Pediatrics",
  "Fever & General": "General Medicine",
  Other: "Other"
};

export function DoctorFinder({ selectedConcern, setSelectedConcern, onUserMessage, onBotMessage, onBook }: DoctorFinderProps) {
  const selectedSpecialty = concernMap[selectedConcern];
  const doctors =
    selectedSpecialty && selectedSpecialty !== "Other"
      ? clinicData.doctors.filter((doctor) => doctor.specialty === selectedSpecialty)
      : clinicData.doctors;

  if (!selectedConcern) {
    return (
      <div className="flex flex-wrap gap-2">
        {Object.keys(concernMap).map((concern, index) => (
          <motion.button
            key={concern}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => {
              setSelectedConcern(concern);
              onUserMessage(concern);
              onBotMessage("Based on that concern, these doctors are the best match.");
            }}
            className="rounded-full border border-[var(--border)] bg-white px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary-light)] hover:text-[var(--accent-primary)]"
          >
            {concern}
          </motion.button>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-3 md:grid-cols-2">
      {doctors.map((doctor, index) => (
        <DoctorCard key={doctor.id} doctor={doctor} index={index} onBook={onBook} />
      ))}
    </div>
  );
}
