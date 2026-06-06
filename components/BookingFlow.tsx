"use client";

import { motion } from "framer-motion";
import { Baby, CalendarDays, Clock, HeartPulse, Stethoscope, User, Wand2 } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { clinicData, specialtyDescriptions } from "@/lib/clinicData";
import type { BookingState, GuidedStage, Specialty } from "@/lib/types";
import { DoctorCard } from "@/components/DoctorCard";
import { ConfirmationCard } from "@/components/ConfirmationCard";

interface BookingFlowProps {
  stage: GuidedStage;
  booking: BookingState;
  setStage: (stage: GuidedStage) => void;
  updateBooking: (patch: Partial<BookingState>) => void;
  onUserMessage: (content: string) => void;
  onBotMessage: (content: string) => void;
}

const specialtyIcons: Record<Specialty, typeof Stethoscope> = {
  "General Medicine": Stethoscope,
  Cardiology: HeartPulse,
  Dermatology: Wand2,
  Pediatrics: Baby
};

const timeSlots = ["09:30 AM", "10:00 AM", "11:30 AM", "02:00 PM", "04:30 PM", "06:00 PM"];

function nextSevenDays() {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index + 1);
    return {
      iso: date.toISOString(),
      label: date.toLocaleDateString("en", { weekday: "short" }),
      day: date.toLocaleDateString("en", { day: "2-digit" }),
      full: date.toLocaleDateString("en", { weekday: "long", month: "long", day: "numeric" }),
      slots: index % 3 === 0 ? 2 : 3
    };
  });
}

function InlineField({
  label,
  placeholder,
  onSubmit
}: {
  label: string;
  placeholder: string;
  onSubmit: (value: string) => void;
}) {
  const [value, setValue] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = value.trim();
    if (trimmed) {
      onSubmit(trimmed);
      setValue("");
    }
  };

  return (
    <form onSubmit={submit} className="rounded-xl border border-[var(--border)] bg-white p-4 shadow-sm">
      <label className="mb-2 block text-xs font-semibold text-[var(--text-secondary)]">{label}</label>
      <div className="flex gap-2">
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={placeholder}
          className="field-focus h-10 min-w-0 flex-1 rounded-lg border border-[var(--border)] bg-[var(--bg-surface-2)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)]"
        />
        <button
          disabled={!value.trim()}
          className="rounded-lg bg-[var(--accent-primary)] px-4 text-sm font-medium text-white hover:bg-[#1a5fd4] disabled:opacity-40"
        >
          Save
        </button>
      </div>
    </form>
  );
}

export function BookingFlow({ stage, booking, setStage, updateBooking, onUserMessage, onBotMessage }: BookingFlowProps) {
  const dates = useMemo(() => nextSevenDays(), []);
  const doctors = clinicData.doctors.filter((doctor) => !booking.specialty || doctor.specialty === booking.specialty);

  if (stage === "booking_specialty") {
    return (
      <div className="grid gap-3 sm:grid-cols-2">
        {(Object.keys(specialtyDescriptions) as Specialty[]).map((specialty, index) => {
          const Icon = specialtyIcons[specialty];
          return (
            <motion.button
              key={specialty}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04, duration: 0.18 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                updateBooking({ specialty });
                onUserMessage(specialty);
                onBotMessage(`Great. Please choose an available ${specialty} doctor.`);
                setStage("booking_doctor");
              }}
              className="rounded-xl border border-[var(--border)] bg-white p-4 text-left hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary-light)] hover:shadow-sm"
            >
              <Icon size={20} className="text-[var(--accent-primary)]" />
              <h3 className="mt-3 text-[13px] font-semibold text-[var(--text-primary)]">{specialty}</h3>
              <p className="mt-1 text-xs leading-5 text-[var(--text-secondary)]">{specialtyDescriptions[specialty]}</p>
            </motion.button>
          );
        })}
      </div>
    );
  }

  if (stage === "booking_doctor") {
    return (
      <div className="grid gap-3 md:grid-cols-2">
        {doctors.map((doctor, index) => (
          <DoctorCard
            key={doctor.id}
            doctor={doctor}
            index={index}
            onBook={() => {
              updateBooking({ doctorId: doctor.id });
              onUserMessage(doctor.name);
              onBotMessage("Perfect. Please select a preferred appointment date.");
              setStage("booking_date");
            }}
          />
        ))}
      </div>
    );
  }

  if (stage === "booking_date") {
    return (
      <div className="overflow-x-auto scroll-smooth pb-2">
        <div className="flex snap-x snap-mandatory gap-2">
          {dates.map((date) => (
            <motion.button
              layout
              key={date.iso}
              onClick={() => {
                updateBooking({ date: date.full });
                onUserMessage(date.full);
                onBotMessage("Thanks. Which time works best for you?");
                setStage("booking_time");
              }}
              className="min-w-[92px] snap-start rounded-lg border border-[var(--border)] bg-white px-3.5 py-2.5 text-center hover:border-[var(--accent-primary)]"
            >
              <p className="text-[10px] uppercase text-[var(--text-tertiary)]">{date.label}</p>
              <p className="mt-1 text-lg font-semibold text-[var(--text-primary)]">{date.day}</p>
              <span className="mt-1 block text-[11px] text-[var(--accent-primary)]">{date.slots} slots</span>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }

  if (stage === "booking_time") {
    return (
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {timeSlots.map((time) => (
          <button
            key={time}
            onClick={() => {
              updateBooking({ time });
              onUserMessage(time);
              onBotMessage("Almost done. What name should we use for the appointment request?");
              setStage("booking_name");
            }}
            className="flex items-center justify-center gap-2 rounded-lg border border-[var(--border)] bg-white px-4 py-2 text-xs text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary-light)]"
          >
            <Clock size={15} />
            {time}
          </button>
        ))}
      </div>
    );
  }

  if (stage === "booking_name") {
    return (
      <InlineField
        label="Patient name"
        placeholder="Enter full name"
        onSubmit={(value) => {
          updateBooking({ patientName: value });
          onUserMessage(value);
          onBotMessage("Thank you. Please share a phone number for appointment follow-up.");
          setStage("booking_phone");
        }}
      />
    );
  }

  if (stage === "booking_phone") {
    return (
      <InlineField
        label="Phone number"
        placeholder="03XX-XXXXXXX"
        onSubmit={(value) => {
          updateBooking({ phone: value });
          onUserMessage(value);
          onBotMessage("Here is your appointment request summary.");
          setStage("booking_confirm");
        }}
      />
    );
  }

  if (stage === "booking_confirm") {
    return (
      <ConfirmationCard
        booking={booking}
        onConfirm={() => {
          onUserMessage("Confirm Booking");
          onBotMessage("Your appointment request has been noted. Is there anything else I can help you with?");
          setStage("free_chat");
        }}
        onReschedule={() => {
          updateBooking({ date: undefined, time: undefined });
          onUserMessage("Reschedule");
          onBotMessage("No problem. Please select a new preferred date.");
          setStage("booking_date");
        }}
      />
    );
  }

  return null;
}
