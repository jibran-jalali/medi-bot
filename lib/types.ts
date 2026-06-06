export type Specialty = "General Medicine" | "Cardiology" | "Dermatology" | "Pediatrics";

export type ChatRole = "user" | "assistant" | "system";

export type GuidedStage =
  | "welcome"
  | "intent"
  | "booking_specialty"
  | "booking_doctor"
  | "booking_date"
  | "booking_time"
  | "booking_name"
  | "booking_phone"
  | "booking_confirm"
  | "doctor_concern"
  | "doctor_results"
  | "free_chat";

export interface ChatMessage {
  id: string;
  role: Exclude<ChatRole, "system">;
  content: string;
  timestamp: string;
  streaming?: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: Specialty;
  avatar_color: string;
  available_days: string[];
  rating: number;
  patient_count: number;
  bio_one_liner: string;
  status: "Available" | "Busy";
}

export interface ClinicHours {
  open: string;
  close: string;
  closed?: boolean;
}

export interface Service {
  name: string;
  description: string;
  estimated_cost_pkr: number;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ClinicData {
  name: string;
  tagline: string;
  address: string;
  phone: string;
  emergency_number: string;
  working_hours: Record<string, ClinicHours>;
  doctors: Doctor[];
  services: Service[];
  insurance_providers: string[];
  faqs: FAQ[];
}

export interface BookingState {
  specialty?: Specialty;
  doctorId?: string;
  date?: string;
  time?: string;
  patientName?: string;
  phone?: string;
}

export interface ApiMessage {
  role: "user" | "assistant";
  content: string;
}
