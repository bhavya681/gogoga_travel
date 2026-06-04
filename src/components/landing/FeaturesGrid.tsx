"use client";

import { motion } from "framer-motion";
import {
  Bot,
  MapPin,
  Palette,
  Users,
  MessageCircle,
  Sparkles,
  TrendingUp,
  FileText,
  Route,
  Calendar,
  Brain,
  Ticket,
  Mic,
  Bell,
  GitMerge,
  Target,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

const features = [
  { title: "AI Itinerary Builder", description: "Generate complete day-by-day itineraries with hotels, activities, and transport.", icon: Bot, gradient: "from-emerald-500/20 to-emerald-600/5", size: "lg" as const },
  { title: "Smart Package Recommendation", description: "AI analyzes preferences and suggests optimal packages with confidence scores.", icon: Sparkles, gradient: "from-cyan-500/20 to-cyan-600/5", size: "md" as const },
  { title: "Nearby Destination Detection", description: "Automatically discover and merge nearby destinations for extended trips.", icon: MapPin, gradient: "from-emerald-500/20 to-cyan-500/5", size: "md" as const },
  { title: "AI Day Planner", description: "Optimize each day with smart scheduling, rest periods, and activity timing.", icon: Calendar, gradient: "from-cyan-500/20 to-emerald-500/5", size: "sm" as const },
  { title: "AI Travel Assistant", description: "24/7 conversational AI for queries, bookings, and upsells.", icon: Brain, gradient: "from-emerald-500/20 to-cyan-500/5", size: "sm" as const },
  { title: "White Label Branding", description: "Your logo, colors, and domain on every proposal and client portal.", icon: Palette, gradient: "from-cyan-500/20 to-cyan-600/5", size: "md" as const },
  { title: "CRM Automation", description: "Automated lead scoring, pipeline management, and follow-up sequences.", icon: Users, gradient: "from-emerald-500/20 to-cyan-500/5", size: "md" as const },
  { title: "AI Ticket Automation", description: "Auto-route, prioritize, and resolve support tickets with AI.", icon: Ticket, gradient: "from-cyan-500/20 to-emerald-500/5", size: "sm" as const },
  { title: "WhatsApp Automation", description: "Send proposals, collect payments, and nurture leads via WhatsApp.", icon: MessageCircle, gradient: "from-emerald-500/20 to-emerald-600/5", size: "md" as const },
  { title: "Real-Time Pricing", description: "Live hotel and flight rates with automatic price alerts.", icon: TrendingUp, gradient: "from-emerald-500/20 to-cyan-500/5", size: "sm" as const },
  { title: "Dynamic Proposal Generator", description: "Branded PDF proposals with itineraries and pricing in one click.", icon: FileText, gradient: "from-cyan-500/20 to-cyan-600/5", size: "md" as const },
  { title: "Multi-City Planner", description: "Plan complex multi-destination trips with optimized routes.", icon: Route, gradient: "from-emerald-500/20 to-emerald-600/5", size: "lg" as const },
  { title: "AI Lead Scoring", description: "Predictive scoring ranks leads by conversion probability.", icon: Target, gradient: "from-cyan-500/20 to-emerald-500/5", size: "sm" as const },
  { title: "AI Upsell Engine", description: "Suggests add-ons and upgrades based on client profile.", icon: GitMerge, gradient: "from-emerald-500/20 to-cyan-500/5", size: "sm" as const },
  { title: "AI Voice Assistant", description: "Voice-powered trip planning with natural language queries.", icon: Mic, gradient: "from-cyan-500/20 to-cyan-600/5", size: "sm" as const },
  { title: "AI Follow-up Assistant", description: "Smart reminders and automated follow-up sequences.", icon: Bell, gradient: "from-emerald-500/20 to-emerald-600/5", size: "sm" as const },
];

const sizeClasses = { sm: "col-span-1", md: "col-span-1", lg: "col-span-1 sm:col-span-2" };

export function FeaturesGrid() {
  return (
    <section id="features" className="section-surface section-muted relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader badge="Platform Features" title="Your Complete AI Travel" highlight="Operating System" description="Every tool you need to build, sell, and automate your travel business — powered by AI." />
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <motion.div key={feature.title} variants={fadeInUp} className={cn(sizeClasses[feature.size])}>
              <GlassCard className={cn("group relative h-full p-6", `bg-gradient-to-br ${feature.gradient}`)} glow>
                <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }} className="mb-4 inline-flex rounded-xl border border-border bg-secondary/60 p-3">
                  <feature.icon className="h-5 w-5 text-emerald-400" />
                </motion.div>
                <h3 className="mb-2 font-semibold text-foreground group-hover:text-emerald-400 transition-colors">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
