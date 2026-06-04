export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  gradient: string;
  keywords: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "best-b2b-travel-portal-india",
    title: "Best B2B Travel Portal in India for Travel Agents (2026 Guide)",
    excerpt:
      "Compare top B2B travel portals in India. Learn why AI-powered white-label platforms are transforming how travel agents sell packages.",
    category: "B2B Travel",
    readTime: "8 min read",
    date: "2026-05-15",
    gradient: "from-emerald-500/30 to-cyan-500/20",
    keywords: ["b2b travel portal india", "white label travel portal"],
  },
  {
    slug: "travel-crm-software-guide",
    title: "Travel CRM Software: Complete Guide for Travel Agencies",
    excerpt:
      "Everything you need to know about travel agency CRM software — lead scoring, WhatsApp automation, and AI-powered follow-ups.",
    category: "CRM",
    readTime: "10 min read",
    date: "2026-05-10",
    gradient: "from-cyan-500/30 to-emerald-500/20",
    keywords: ["travel agency crm software"],
  },
  {
    slug: "white-label-travel-portal",
    title: "White Label Travel Portal: Build Your Brand Without Operations",
    excerpt:
      "Launch your own branded travel portal with zero operations overhead. GoGaga handles fulfillment while you focus on sales.",
    category: "White Label",
    readTime: "7 min read",
    date: "2026-05-05",
    gradient: "from-emerald-500/30 to-teal-500/20",
    keywords: ["white label travel portal"],
  },
  {
    slug: "itinerary-builder-travel-agents",
    title: "AI Itinerary Builder for Travel Agents: Save 10+ Hours Per Week",
    excerpt:
      "How AI itinerary builders generate day-by-day plans, merge nearby destinations, and create branded PDF proposals in seconds.",
    category: "AI Tools",
    readTime: "6 min read",
    date: "2026-04-28",
    gradient: "from-cyan-500/30 to-blue-500/20",
    keywords: ["itinerary builder for travel agents"],
  },
  {
    slug: "travel-agent-growth-tips",
    title: "10 AI-Powered Growth Tips for Travel Agents in 2026",
    excerpt:
      "Proven strategies to 3x your travel agency revenue using AI automation, WhatsApp marketing, and smart package recommendations.",
    category: "Growth",
    readTime: "9 min read",
    date: "2026-04-20",
    gradient: "from-emerald-500/30 to-green-500/20",
    keywords: ["travel agent growth", "b2b travel portal india"],
  },
];

export async function fetchBlogPosts(): Promise<BlogPost[]> {
  await new Promise((r) => setTimeout(r, 300));
  return blogPosts;
}

export async function fetchBlogPost(slug: string): Promise<BlogPost | undefined> {
  await new Promise((r) => setTimeout(r, 200));
  return blogPosts.find((p) => p.slug === slug);
}
