import {
  Building2,
  FileText,
  Globe,
  Hotel,
  Map,
  MessageCircle,
  Palette,
  TrendingUp,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const BUSINESS_TYPES = [
  "Travel Agent",
  "Freelancer",
  "Startup",
  "Franchise Owner",
  "Tour Operator",
] as const;

export const HERO_STATS = [
  { value: 3000, suffix: "+", label: "Travel Agents" },
  { value: 65, suffix: "+", label: "Countries" },
  { value: 98, suffix: "%", label: "AI Accuracy" },
];

export const HERO_TRUST = [
  "AI Itinerary Builder",
  "White Label Branding",
  "Real-Time Pricing",
  "CRM Automation",
];

export const REGISTER_FEATURES: {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
}[] = [
  { title: "AI Itinerary Builder", description: "Day-by-day plans in seconds", icon: Map, gradient: "from-emerald-500/20 to-cyan-500/5" },
  { title: "Smart Pricing Engine", description: "Live margins & markups", icon: TrendingUp, gradient: "from-cyan-500/20 to-blue-500/5" },
  { title: "CRM Automation", description: "Leads, pipeline, follow-ups", icon: Users, gradient: "from-violet-500/20 to-purple-500/5" },
  { title: "WhatsApp Automation", description: "Proposals on autopilot", icon: MessageCircle, gradient: "from-green-500/20 to-emerald-500/5" },
  { title: "White Label Branding", description: "Your logo on everything", icon: Palette, gradient: "from-pink-500/20 to-rose-500/5" },
  { title: "AI Travel Planner", description: "Multi-city smart routing", icon: Globe, gradient: "from-amber-500/20 to-orange-500/5" },
  { title: "Real-Time Hotel Pricing", description: "Instant rate intelligence", icon: Hotel, gradient: "from-teal-500/20 to-cyan-500/5" },
  { title: "Proposal Generator", description: "Branded PDFs in one click", icon: FileText, gradient: "from-indigo-500/20 to-blue-500/5" },
  { title: "Lead Management", description: "Hot prospect scoring", icon: Zap, gradient: "from-yellow-500/20 to-amber-500/5" },
  { title: "Multi-city Planner", description: "Merge destinations with AI", icon: Building2, gradient: "from-emerald-500/20 to-teal-500/5" },
];

export const HOW_IT_WORKS = [
  { step: 1, title: "Register", description: "Create your free agency account" },
  { step: 2, title: "Setup Branding", description: "Logo, colors, white-label portal" },
  { step: 3, title: "Add Pricing", description: "Markup rules & margin controls" },
  { step: 4, title: "Build Itinerary", description: "AI generates your first package" },
  { step: 5, title: "Share Proposal", description: "PDF + WhatsApp to clients" },
  { step: 6, title: "Close Sales", description: "Track deals in CRM pipeline" },
];

export const PARTNER_LOGOS = [
  "IndiGo", "Air India", "MakeMyTrip", "TBO", "Amadeus", "Goibibo",
];

export const TESTIMONIALS = [
  { name: "Rahul Mehta", role: "Travel Agent", city: "Mumbai", quote: "GoGaga 3x'd our proposal speed. Clients love the branded PDFs.", rating: 5 },
  { name: "Priya Nair", role: "Franchise Owner", city: "Kochi", quote: "White-label setup felt like a premium product from day one.", rating: 5 },
  { name: "Amit Shah", role: "Tour Operator", city: "Ahmedabad", quote: "WhatsApp automation alone paid for the subscription in week one.", rating: 5 },
];

export const AI_QUICK_ACTIONS = [
  "Build Itinerary",
  "Setup CRM",
  "Configure Pricing",
  "Start White Label Portal",
];

export const FAQ_ITEMS = [
  { q: "Is registration free?", a: "Yes — free trial with AI itineraries, CRM, and WhatsApp tools. No credit card required." },
  { q: "How fast is onboarding?", a: "Most agents go live in under 15 minutes with our AI setup assistant." },
  { q: "Can I use my branding?", a: "Full white-label: your logo, colors, and domain on all client touchpoints." },
];
