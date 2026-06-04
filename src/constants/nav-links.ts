import {
  Bot,
  Palette,
  TrendingUp,
  Users,
  MessageCircle,
  FileText,
  Route,
  Calculator,
  Calendar,
  Ticket,
  BarChart3,
  Bell,
  Headphones,
  BookOpen,
  HelpCircle,
  FileCode,
  GraduationCap,
  Map,
  type LucideIcon,
} from "lucide-react";

export interface NavDropdownItem {
  label: string;
  href: string;
  description: string;
  icon: LucideIcon;
}

export interface NavDropdown {
  id: string;
  label: string;
  items: NavDropdownItem[];
}

export const navDropdowns: NavDropdown[] = [
  {
    id: "features",
    label: "Features",
    items: [
      {
        label: "AI Itinerary Builder",
        href: "/features#itinerary",
        description: "Generate travel itineraries instantly with AI.",
        icon: Bot,
      },
      {
        label: "White Label Branding",
        href: "/features#branding",
        description: "Customize proposals with your own branding.",
        icon: Palette,
      },
      {
        label: "Real-Time Pricing",
        href: "/features#pricing-engine",
        description: "Get live hotel and flight pricing.",
        icon: TrendingUp,
      },
      {
        label: "CRM Dashboard",
        href: "/#crm",
        description: "Manage leads and follow-ups easily.",
        icon: Users,
      },
      {
        label: "WhatsApp Automation",
        href: "/#automation",
        description: "Automate customer communication.",
        icon: MessageCircle,
      },
      {
        label: "Proposal Generator",
        href: "/features#proposal",
        description: "Create professional travel proposals.",
        icon: FileText,
      },
    ],
  },
  {
    id: "ai-planner",
    label: "AI Planner",
    items: [
      {
        label: "Smart Trip Planner",
        href: "/how-it-works",
        description: "Plan complete trips with AI assistance.",
        icon: Bot,
      },
      {
        label: "Multi-city Planning",
        href: "/#smart-package-engine",
        description: "Build complex multi-destination itineraries.",
        icon: Route,
      },
      {
        label: "AI Route Optimizer",
        href: "/#smart-package-engine",
        description: "Optimize routes for time and cost.",
        icon: Route,
      },
      {
        label: "Cost Calculator",
        href: "/#smart-package-engine",
        description: "Estimate trip costs in real-time.",
        icon: Calculator,
      },
      {
        label: "AI Day Planner",
        href: "/how-it-works",
        description: "Schedule activities day by day.",
        icon: Calendar,
      },
    ],
  },
  {
    id: "crm",
    label: "CRM",
    items: [
      {
        label: "Lead Management",
        href: "/#crm",
        description: "Track and nurture your sales pipeline.",
        icon: Users,
      },
      {
        label: "Ticket Automation",
        href: "/#crm",
        description: "Automate support ticket workflows.",
        icon: Ticket,
      },
      {
        label: "Customer Analytics",
        href: "/#analytics",
        description: "Insights into customer behavior.",
        icon: BarChart3,
      },
      {
        label: "Follow-up System",
        href: "/#crm",
        description: "Never miss a follow-up again.",
        icon: Bell,
      },
      {
        label: "AI Support Desk",
        href: "/#crm",
        description: "AI-powered customer support routing.",
        icon: Headphones,
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    items: [
      {
        label: "Blog",
        href: "/blog",
        description: "Latest travel business insights.",
        icon: BookOpen,
      },
      {
        label: "Help Center",
        href: "/contact",
        description: "Get help and support.",
        icon: HelpCircle,
      },
      {
        label: "API Docs",
        href: "/#api",
        description: "Developer documentation and APIs.",
        icon: FileCode,
      },
      {
        label: "Tutorials",
        href: "/how-it-works",
        description: "Step-by-step platform guides.",
        icon: GraduationCap,
      },
      {
        label: "Travel Business Guides",
        href: "/blog",
        description: "Grow your travel agency.",
        icon: Map,
      },
    ],
  },
];

export const navLinks = [
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

// Keep legacy exports used by other sections
export { packageCards, liveActivities, aiRecommendations, partnerLogos, onboardingSteps } from "./navigation-data";
