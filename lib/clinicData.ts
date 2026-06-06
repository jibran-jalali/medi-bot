import type { ClinicData, Specialty } from "@/lib/types";

export const clinicData: ClinicData = {
  name: "Kareem Medical Center",
  tagline: "Where care meets precision",
  address: "Block 5, Clifton, Karachi",
  phone: "021-3580-XXXX",
  emergency_number: "021-XXXX-XXXX",
  working_hours: {
    Monday: { open: "09:00", close: "20:00" },
    Tuesday: { open: "09:00", close: "20:00" },
    Wednesday: { open: "09:00", close: "20:00" },
    Thursday: { open: "09:00", close: "20:00" },
    Friday: { open: "09:00", close: "20:00" },
    Saturday: { open: "10:00", close: "18:00" },
    Sunday: { open: "00:00", close: "00:00", closed: true }
  },
  doctors: [
    {
      id: "sara-ahmed",
      name: "Dr. Sara Ahmed",
      specialty: "General Medicine",
      avatar_color: "#1D6AE5",
      available_days: ["Monday", "Wednesday", "Friday"],
      rating: 4.9,
      patient_count: 120,
      bio_one_liner: "Primary care physician focused on clear, calm diagnosis pathways.",
      status: "Available"
    },
    {
      id: "imran-khan",
      name: "Dr. Imran Khan",
      specialty: "Cardiology",
      avatar_color: "#7C3AED",
      available_days: ["Tuesday", "Thursday"],
      rating: 4.8,
      patient_count: 96,
      bio_one_liner: "Heart health specialist for screenings, follow-ups, and risk review.",
      status: "Busy"
    },
    {
      id: "fatima-raza",
      name: "Dr. Fatima Raza",
      specialty: "Dermatology",
      avatar_color: "#DB2777",
      available_days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      rating: 4.9,
      patient_count: 140,
      bio_one_liner: "Dermatologist for skin, hair, acne, allergy, and cosmetic concerns.",
      status: "Available"
    },
    {
      id: "khalid-mehmood",
      name: "Dr. Khalid Mehmood",
      specialty: "Pediatrics",
      avatar_color: "#D97706",
      available_days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      rating: 4.7,
      patient_count: 88,
      bio_one_liner: "Child health physician for infants, children, and adolescent care.",
      status: "Available"
    }
  ],
  services: [
    { name: "General Consultation", description: "Initial clinical assessment and care plan.", estimated_cost_pkr: 2500 },
    { name: "Cardiology Review", description: "Heart health evaluation with specialist guidance.", estimated_cost_pkr: 4500 },
    { name: "Dermatology Consultation", description: "Skin, hair, and allergy consultation.", estimated_cost_pkr: 3500 },
    { name: "Pediatric Checkup", description: "Routine child health review and growth tracking.", estimated_cost_pkr: 3000 }
  ],
  insurance_providers: ["Jubilee", "EFU", "Adamjee", "State Life"],
  faqs: [
    { question: "Where is the clinic located?", answer: "Kareem Medical Center is in Block 5, Clifton, Karachi." },
    { question: "What are your timings?", answer: "We are open Mon-Fri 9am-8pm and Saturday 10am-6pm. Sunday is closed." },
    { question: "Do you accept insurance?", answer: "We support Jubilee, EFU, Adamjee, and State Life." },
    { question: "Can I book an appointment online?", answer: "Yes. MediAssist can collect your appointment request details for the clinic team." }
  ]
};

export const specialtyDescriptions: Record<Specialty, string> = {
  "General Medicine": "Fever, flu, fatigue, and routine care",
  Cardiology: "Chest discomfort, blood pressure, heart review",
  Dermatology: "Skin, hair, acne, allergy, and rashes",
  Pediatrics: "Child health, fever, growth, and vaccines"
};
