"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Target,
  TrendingUp,
  Calendar,
  AlertTriangle,
  MapPin,
  Hotel,
  DollarSign,
  Bell,
  Headphones,
  Network,
  Sparkles,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const modules = [
  { title: "AI Proposal Generator", icon: FileText, tag: "Sales" },
  { title: "AI PDF Itinerary Generator", icon: FileText, tag: "Content" },
  { title: "AI Lead Scoring", icon: Target, tag: "CRM" },
  { title: "AI Sales Copilot", icon: TrendingUp, tag: "Sales" },
  { title: "AI Destination Matcher", icon: MapPin, tag: "Planning" },
  { title: "AI Hotel Recommender", icon: Hotel, tag: "Booking" },
  { title: "AI Cost Optimizer", icon: DollarSign, tag: "Pricing" },
  { title: "AI Seasonal Suggestions", icon: Calendar, tag: "Intelligence" },
  { title: "AI Risk Alerts", icon: AlertTriangle, tag: "Safety" },
  { title: "AI Follow-up Assistant", icon: Bell, tag: "Automation" },
  { title: "AI Customer Support", icon: Headphones, tag: "Support" },
  { title: "AI Multi-Agent System", icon: Network, tag: "Enterprise" },
];

const tagColors: Record<string, string> = {
  Sales: "bg-emerald-500/20 text-emerald-400",
  Content: "bg-cyan-500/20 text-cyan-400",
  CRM: "bg-purple-500/20 text-purple-400",
  Planning: "bg-emerald-500/20 text-emerald-400",
  Booking: "bg-cyan-500/20 text-cyan-400",
  Pricing: "bg-green-500/20 text-green-400",
  Intelligence: "bg-blue-500/20 text-blue-400",
  Safety: "bg-red-500/20 text-red-400",
  Automation: "bg-pink-500/20 text-pink-400",
  Support: "bg-indigo-500/20 text-indigo-400",
  Enterprise: "bg-violet-500/20 text-violet-400",
};

export function AdvancedAIModules() {
  return (
    <section id="ai-modules" className="section-surface relative">
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 via-transparent to-cyan-500/5" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader badge="Advanced AI Modules" title="Enterprise-Grade" highlight="AI Intelligence" description="12 specialized AI modules working together as your travel business copilot." />
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {modules.map((mod) => (
            <motion.div key={mod.title} variants={fadeInUp}>
              <GlassCard className="group relative h-full p-5 overflow-hidden" glow>
                <div className="relative">
                  <div className="mb-3 flex items-center justify-between">
                    <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-secondary/60">
                      <mod.icon className="h-5 w-5 text-emerald-400" />
                    </motion.div>
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${tagColors[mod.tag]}`}>{mod.tag}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-foreground group-hover:text-emerald-400 transition-colors">{mod.title}</h3>
                  <Sparkles className="absolute -right-2 -top-2 h-4 w-4 text-emerald-400/20" />
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
