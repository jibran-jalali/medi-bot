"use client";

import { motion } from "framer-motion";
import { Clock, ExternalLink, MapPin, Phone, Siren } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { clinicData } from "@/lib/clinicData";

const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function minutesFromTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function RightPanel() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const today = dayNames[now.getDay()];
  const hours = clinicData.working_hours[today];
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const isOpen = Boolean(hours && !hours.closed && currentMinutes >= minutesFromTime(hours.open) && currentMinutes <= minutesFromTime(hours.close));
  const todaysDoctors = useMemo(
    () => clinicData.doctors.filter((doctor) => doctor.available_days.includes(today)),
    [today]
  );

  return (
    <motion.aside
      initial={{ opacity: 0, x: 28 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2, delay: 0.2, ease: "easeOut" }}
      className="hidden h-screen w-[280px] shrink-0 flex-col gap-5 border-l border-[var(--border)] bg-[var(--bg-surface)] px-4 py-5 xl:flex"
    >
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--text-tertiary)]">Today at Kareem Medical</p>
        <h2 className="mt-3 font-mono text-4xl font-bold leading-none tracking-[-0.01em] text-[var(--text-primary)]">
          {now.toLocaleTimeString("en", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true })}
        </h2>
        <p className="mt-2 text-xs text-[var(--text-tertiary)]">{today}, Clifton Karachi</p>
      </div>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-[var(--text-primary)]">Available Doctors</h3>
          <span className="rounded-full bg-[var(--bg-surface-2)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)]">{todaysDoctors.length} today</span>
        </div>
        <div className="space-y-2">
          {todaysDoctors.map((doctor) => (
            <div key={doctor.id} className="flex items-center gap-2 rounded-lg p-2 hover:bg-[var(--bg-surface-2)]">
              <div className="h-2 w-2 rounded-full bg-[var(--accent-success)]" />
              <div
                className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[10px] font-semibold text-white"
                style={{ backgroundColor: doctor.avatar_color }}
              >
                {doctor.name.replace("Dr. ", "").split(" ").map((part) => part[0]).join("")}
              </div>
              <div className="min-w-0">
                <p className="truncate text-[13px] font-medium text-[var(--text-primary)]">{doctor.name}</p>
                <p className="truncate text-[11px] text-[var(--text-tertiary)]">{doctor.specialty}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[10px] bg-[var(--bg-surface-2)] p-3.5">
        <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
          <Clock size={14} className="text-[var(--text-tertiary)]" />
          Clinic Hours
        </div>
        <div className="mt-3 flex items-end justify-between">
          <div>
            <p className="text-[22px] font-bold leading-none text-[var(--text-primary)]">{hours.closed ? "Closed" : `${hours.open} - ${hours.close}`}</p>
            <p className="mt-2 text-[11px] text-[var(--text-tertiary)]">Mon-Sat reception desk</p>
          </div>
          <span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${isOpen ? "bg-[#DCFCE7] text-[var(--accent-success)]" : "bg-[#FEE2E2] text-[var(--accent-danger)]"}`}>
            {isOpen ? "OPEN" : "CLOSED"}
          </span>
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold text-[var(--text-primary)]">Quick Contact</h3>
        <div className="mt-3 space-y-3 text-[13px] text-[var(--text-secondary)]">
          <p className="flex items-center gap-2">
            <Phone size={14} className="text-[var(--text-tertiary)]" />
            {clinicData.phone}
          </p>
          <p className="flex items-center gap-2">
            <MapPin size={14} className="text-[var(--text-tertiary)]" />
            {clinicData.address}
          </p>
        </div>
        <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-white px-4 py-2.5 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-2)]">
          Get Directions <ExternalLink size={14} />
        </button>
      </section>

      <section className="mt-auto rounded-[10px] border border-[#FECACA] bg-[#FEF2F2] p-3.5">
        <div className="flex items-start gap-3">
          <Siren size={16} className="mt-0.5 text-[var(--accent-danger)]" />
          <div>
            <p className="text-xs font-semibold text-[var(--accent-danger)]">24/7 Emergency</p>
            <p className="mt-1 text-[13px] font-medium text-[var(--text-primary)]">{clinicData.emergency_number}</p>
          </div>
        </div>
      </section>
    </motion.aside>
  );
}
