"use client";

import { motion } from "framer-motion";
import { Bot, CalendarCheck, FileText, LayoutDashboard, Settings, Stethoscope, Users, Activity, Award } from "lucide-react";
import { clinicData } from "@/lib/clinicData";
import { MedicalCross } from "@/components/MedicalCross";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "AI Assistant", icon: Bot, active: true },
  { label: "Appointments", icon: CalendarCheck },
  { label: "Doctors", icon: Stethoscope },
  { label: "Records", icon: FileText },
  { label: "Settings", icon: Settings }
];

export function LeftPanel() {
  return (
    <motion.aside
      initial={{ opacity: 0, x: -28 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="hidden h-screen w-[260px] shrink-0 flex-col border-r border-[var(--border)] bg-[var(--bg-left-panel)] p-4 lg:flex"
    >
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 place-items-center rounded-[10px] border border-[var(--border)] bg-white shadow-sm">
          <MedicalCross size={28} />
        </div>
        <div>
          <h1 className="text-[15px] font-semibold leading-tight tracking-[-0.01em] text-[var(--text-primary)]">{clinicData.name}</h1>
          <p className="mt-0.5 text-[11px] text-[var(--text-tertiary)]">{clinicData.tagline}</p>
        </div>
      </div>

      <div className="my-5 h-px bg-[var(--border)]" />

      <nav className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-[13px] ${
                item.active
                  ? "bg-[var(--accent-primary-light)] font-medium text-[var(--accent-primary)]"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)]"
              }`}
            >
              <Icon size={16} strokeWidth={1.5} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-7 min-h-0 flex-1">
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--text-tertiary)]">Doctors</p>
        <div className="max-h-[330px] space-y-1 overflow-y-auto">
          {clinicData.doctors.map((doctor) => (
            <motion.div
              key={doctor.id}
              className="rounded-lg p-2.5 hover:bg-[var(--bg-surface-2)]"
            >
              <div className="flex items-center gap-3">
                <div
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-semibold text-white"
                  style={{ backgroundColor: doctor.avatar_color }}
                >
                  {doctor.name.replace("Dr. ", "").split(" ").map((name) => name[0]).join("")}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium text-[var(--text-primary)]">{doctor.name}</p>
                  <p className="truncate text-[11px] text-[var(--text-tertiary)]">{doctor.specialty}</p>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    doctor.status === "Available" ? "bg-[#DCFCE7] text-[var(--accent-success)]" : "bg-[#FEF3C7] text-[var(--accent-warning)]"
                  }`}
                >
                  {doctor.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[var(--border)] pt-4">
        {[
          { label: "500+", sub: "Patients", icon: Users },
          { label: "4", sub: "Specialists", icon: Activity },
          { label: "15", sub: "Yrs", icon: Award }
        ].map((item) => {
          return (
            <div key={item.sub} className="text-center">
              <p className="text-base font-bold leading-tight text-[var(--text-primary)]">{item.label}</p>
              <p className="mt-1 text-[10px] uppercase text-[var(--text-tertiary)]">{item.sub}</p>
            </div>
          );
        })}
      </div>
    </motion.aside>
  );
}
