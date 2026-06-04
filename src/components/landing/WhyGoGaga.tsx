"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Palette,
  Bot,
  TrendingUp,
  Shield,
  Zap,
  Users,
  Globe,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const benefits = [
  {
    icon: Zap,
    title: "Zero Operations Needed",
    description: "GoGaga handles fulfillment, bookings, and supplier management. You focus purely on sales and client relationships.",
    gradient: "from-emerald-500/20 to-emerald-600/5",
  },
  {
    icon: Bot,
    title: "AI-Powered Itineraries",
    description: "Generate complete day-by-day itineraries with smart destination merging, live pricing, and branded PDF proposals in seconds.",
    gradient: "from-cyan-500/20 to-cyan-600/5",
  },
  {
    icon: Palette,
    title: "White-Label Branding",
    description: "Your logo, colors, and domain on every proposal, client portal, and communication — fully under your brand.",
    gradient: "from-emerald-500/20 to-cyan-500/5",
  },
  {
    icon: TrendingUp,
    title: "Real-Time Pricing",
    description: "Live hotel and flight rates with automatic markup controls, profit margins, and price alert notifications.",
    gradient: "from-cyan-500/20 to-emerald-500/5",
  },
  {
    icon: Shield,
    title: "Fulfillment by GoGaga",
    description: "End-to-end trip fulfillment — hotels, transport, activities, and support handled by GoGaga's operations team.",
    gradient: "from-emerald-500/20 to-emerald-600/5",
  },
  {
    icon: Users,
    title: "Built for Every Travel Pro",
    description: "Designed for travel agents, startups, consultants, and franchise owners across India.",
    gradient: "from-cyan-500/20 to-cyan-600/5",
  },
];

const audiences = [
  { label: "Travel Agents", count: "2,000+" },
  { label: "Startups", count: "150+" },
  { label: "Consultants", count: "500+" },
  { label: "Franchise Owners", count: "80+" },
];

export function WhyGoGaga() {
  return (
    <section id="why-gogaga" className="section-surface section-muted relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Why GoGaga"
          title="India's Smartest AI-Powered"
          highlight="B2B Travel Platform"
          description="GoGaga Holidays is India's leading white-label travel portal — built for agents who want to sell smarter without running operations."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {benefits.map((benefit) => (
            <motion.div key={benefit.title} variants={fadeInUp}>
              <GlassCard
                className={`group h-full bg-gradient-to-br ${benefit.gradient} p-6`}
                glow
              >
                <motion.div
                  whileHover={{ rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.5 }}
                  className="mb-4 inline-flex rounded-xl border border-border bg-secondary/60 p-3"
                >
                  <benefit.icon className="h-5 w-5 text-emerald-400" />
                </motion.div>
                <h3 className="mb-2 font-semibold text-foreground group-hover:text-emerald-400 transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <GlassCard className="p-6 sm:p-8" glow>
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500">
                  <Globe className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Trusted Across India</p>
                  <p className="text-sm text-muted-foreground">No operations. Pure AI-powered sales.</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
                {audiences.map((aud) => (
                  <div key={aud.label} className="text-center">
                    <p className="text-xl font-bold text-emerald-400">{aud.count}</p>
                    <p className="text-xs text-muted-foreground">{aud.label}</p>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2">
                <Sparkles className="h-4 w-4 text-emerald-400" />
                <span className="text-sm text-emerald-400">AI-First Platform</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
