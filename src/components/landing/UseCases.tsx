"use client";

import { motion } from "framer-motion";
import {
  Building2,
  User,
  Rocket,
  Store,
  Briefcase,
  Heart,
  Users,
  Gem,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const useCases = [
  {
    title: "Travel Agencies",
    description: "Scale your agency with AI-powered itinerary building, CRM automation, and white-label client portals.",
    icon: Building2,
    stats: "2,000+ agencies",
    gradient: "from-emerald-500/20 to-emerald-600/5",
  },
  {
    title: "Freelancers",
    description: "Launch your travel business solo with AI handling proposals, pricing, and client communication.",
    icon: User,
    stats: "500+ freelancers",
    gradient: "from-cyan-500/20 to-cyan-600/5",
  },
  {
    title: "Startups",
    description: "Build your travel tech startup on our API-first platform with full white-label capabilities.",
    icon: Rocket,
    stats: "150+ startups",
    gradient: "from-emerald-500/20 to-cyan-500/5",
  },
  {
    title: "Franchise Owners",
    description: "Manage multiple franchise locations with centralized CRM, branding, and AI automation.",
    icon: Store,
    stats: "80+ franchises",
    gradient: "from-cyan-500/20 to-emerald-500/5",
  },
  {
    title: "Corporate Travel",
    description: "Streamline corporate bookings with policy compliance, approval workflows, and expense tracking.",
    icon: Briefcase,
    stats: "200+ corporates",
    gradient: "from-emerald-500/20 to-emerald-600/5",
  },
  {
    title: "Honeymoon Planning",
    description: "Specialized AI for romantic getaways with curated experiences, surprises, and premium hotels.",
    icon: Heart,
    stats: "5,000+ honeymoons",
    gradient: "from-cyan-500/20 to-pink-500/10",
  },
  {
    title: "Group Tours",
    description: "Manage group bookings, bulk pricing, and coordinated itineraries for 10–500+ travelers.",
    icon: Users,
    stats: "1,200+ group tours",
    gradient: "from-emerald-500/20 to-cyan-500/5",
  },
  {
    title: "Luxury Travel",
    description: "Premium concierge AI for high-net-worth clients with bespoke experiences and VIP services.",
    icon: Gem,
    stats: "300+ luxury agents",
    gradient: "from-yellow-500/10 to-amber-500/10",
  },
];

export function UseCases() {
  return (
    <section className="section-surface relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Use Cases"
          title="Built for Every"
          highlight="Travel Business"
          description="Whether you're a solo agent or a franchise network, GoGaga scales with you."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {useCases.map((useCase) => (
            <motion.div key={useCase.title} variants={fadeInUp}>
              <GlassCard
                className={`group h-full bg-gradient-to-br ${useCase.gradient} p-6`}
                glow
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="mb-4 inline-flex rounded-xl border border-border bg-secondary/60 p-3"
                >
                  <useCase.icon className="h-6 w-6 text-emerald-400" />
                </motion.div>
                <h3 className="mb-2 text-lg font-semibold text-foreground group-hover:text-emerald-400 transition-colors">
                  {useCase.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                  {useCase.description}
                </p>
                <span className="inline-flex rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                  {useCase.stats}
                </span>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
