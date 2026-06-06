"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarCheck, Info, Search } from "lucide-react";
import { MedicalCross } from "@/components/MedicalCross";

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  return (
    <div className="flex min-h-full items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="w-full max-w-[420px] rounded-[20px] border border-[var(--border)] bg-white px-9 py-10 text-center shadow-lg"
      >
        <div className="mx-auto mb-6 grid h-14 w-14 place-items-center">
          <MedicalCross size={56} animated />
        </div>
        <h2 className="font-display text-[28px] font-bold leading-tight tracking-[-0.01em] text-[var(--text-primary)]">Hello, I&apos;m MediAssist</h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-[1.6] text-[var(--text-secondary)]">
          Your AI medical receptionist at Kareem Medical Center
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {[
            { label: "Book Appointments", icon: CalendarCheck },
            { label: "Find Doctors", icon: Search },
            { label: "Get Info", icon: Info }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <span key={item.label} className="flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-white px-3.5 py-1.5 text-xs text-[var(--text-secondary)]">
                <Icon size={12} className="text-[var(--accent-primary)]" />
                {item.label}
              </span>
            );
          })}
        </div>
        <button
          onClick={onStart}
          className="mt-8 flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--accent-primary)] text-sm font-medium text-white hover:-translate-y-0.5 hover:bg-[#1a5fd4] hover:shadow-md"
        >
          Start Conversation <ArrowRight size={18} />
        </button>
      </motion.div>
    </div>
  );
}
