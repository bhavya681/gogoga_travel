export interface NavLink {
  label: string;
  href: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
  gradient: string;
  size?: "sm" | "md" | "lg";
}

export interface WorkflowStep {
  step: number;
  title: string;
  description: string;
}

export interface UseCase {
  title: string;
  description: string;
  icon: string;
  stats: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface RegisterFormData {
  name: string;
  agencyName: string;
  email: string;
  phone: string;
  city: string;
  businessType: string;
  password: string;
  confirmPassword: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  delay?: number;
}
