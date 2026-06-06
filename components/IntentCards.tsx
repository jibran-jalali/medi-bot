"use client";

import { motion } from "framer-motion";
import { AlertTriangle, CalendarPlus, Info, Stethoscope } from "lucide-react";

interface IntentCardsProps {
  onSelect: (intent: "book" | "doctor" | "info" | "emergency") => void;
}

const intents = [
  { id: "book", title: "Book Appointment", description: "Schedule your visit", icon: CalendarPlus },
  { id: "doctor", title: "Find a Doctor", description: "Browse specialists", icon: Stethoscope },
  { id: "info", title: "Clinic Info", description: "Hours, location, fees", icon: Info },
  { id: "emergency", title: "Emergency Help", description: "Urgent assistance", icon: AlertTriangle }
] as const;

export function IntentCards({ onSelect }: IntentCardsProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {intents.map((intent, index) => {
        const Icon = intent.icon;
        return (
          <motion.button
            key={intent.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.04, duration: 0.18 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onSelect(intent.id)}
            className="rounded-xl border border-[var(--border)] bg-white p-4 text-left hover:scale-[1.01] hover:border-[var(--accent-primary)] hover:shadow-sm"
          >
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-[var(--accent-primary-light)]">
              <Icon size={20} className={intent.id === "emergency" ? "text-[var(--accent-danger)]" : "text-[var(--accent-primary)]"} />
            </div>
            <h3 className="mt-3 text-[13px] font-semibold text-[var(--text-primary)]">{intent.title}</h3>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">{intent.description}</p>
          </motion.button>
        );
      })}
    </div>
  );
}
