export type EventCategory =
  | "Frontend"
  | "Backend"
  | "AI & ML"
  | "Cloud & DevOps"
  | "Cybersecurity"
  | "Mobile Dev"
  | "Data & Analytics"
  | "UI/UX Design";

export interface Speaker {
  name: string;
  role: string;
  company: string;
  avatar: string;
}

export interface AgendaItem {
  time: string;
  title: string;
  description: string;
  speaker?: string;
}

export interface Event {
  id: string;
  title: string;
  shortDescription: string;
  description: string;
  category: EventCategory;
  date: string;
  time: string;
  location: string;
  isOnline: boolean;
  price: string;
  availableSeats: number;
  totalSeats: number;
  imageUrl: string;
  featured?: boolean;
  tags: string[];
  speakers: Speaker[];
  agenda: AgendaItem[];
}

export interface RegistrationFormData {
  eventId: string;
  eventTitle: string;
  fullName: string;
  email: string;
  phone: string;
  experienceLevel: "Beginner" | "Intermediate" | "Advanced" | "Senior/Lead";
  agreedToTerms: boolean;
}

export interface RegistrationRecord extends RegistrationFormData {
  registrationId: string;
  registeredAt: string;
}
