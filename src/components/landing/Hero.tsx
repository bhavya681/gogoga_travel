"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Globe,
  MapPin,
  Plane,
  Sparkles,
  TrendingUp,
  MessageCircle,
  Hotel,
  BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/shared/GlassCard";
import { FloatingParticles, AnimatedBlobs, GlowOrb } from "@/components/shared/FloatingParticles";
import { InteractiveWorldMap } from "@/components/shared/InteractiveWorldMap";
import { useAnimatedCounter, useTypingEffect } from "@/hooks/useAnimations";
import { fadeInUp, slideInLeft, slideInRight } from "@/lib/animations";

const typingWords = [
  "AI Travel Packages",
  "Smart Itineraries",
  "Branded Proposals",
  "WhatsApp Automation",
];

const stats = [
  { value: 3000, suffix: "+", label: "Travel Agents" },
  { value: 50000, suffix: "+", label: "Trips Planned" },
  { value: 98, suffix: "%", label: "AI Accuracy" },
  { value: 24, suffix: "/7", label: "AI Support" },
];

function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useAnimatedCounter(value);
  return (
    <div className="text-center">
      <div className="text-2xl font-bold text-foreground sm:text-3xl">
        <span ref={ref}>0</span>
        <span className="text-emerald-600 dark:text-emerald-400">{suffix}</span>
      </div>
      <div className="mt-1 text-xs text-muted-foreground">{label}</div>
    </div>
  );
}

export function Hero() {
  const typedText = useTypingEffect(typingWords);

  return (
    <section className="relative min-h-screen overflow-hidden pt-24 pb-16">
      <AnimatedBlobs />
      <FloatingParticles />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left */}
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            animate="visible"
            className="relative z-10"
          >
            <motion.div
              variants={fadeInUp}
              className="badge-accent mb-6 px-4 py-2 text-sm"
            >
              <Sparkles className="h-4 w-4" />
              AI-Powered Travel Business OS
            </motion.div>

            <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Build, Customize & Sell{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                AI Travel
              </span>{" "}
              Packages
            </h1>

            <div className="mt-4 h-8 text-lg text-muted-foreground">
              Generate{" "}
              <span className="font-medium text-emerald-700 dark:text-emerald-400">
                {typedText}
                <span className="animate-pulse">|</span>
              </span>{" "}
              in seconds
            </div>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
              The all-in-one AI platform for travel agents, startups, and franchise
              owners. Build itineraries, automate CRM, send WhatsApp proposals, and
              sell smarter — all white-labeled under your brand.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button variant="glow" size="lg" asChild>
                <Link href="/pricing">
                  Start Free Trial
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <Link href="#ai-chatbot">Talk to AI Assistant</Link>
              </Button>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <div className="flex -space-x--2">
                {["A", "R", "S", "M", "K"].map((letter, i) => (
                  <div
                    key={i}
                    className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-900 bg-gradient-to-br from-emerald-500/80 to-cyan-500/80 text-xs font-bold text-white"
                  >
                    {letter}
                  </div>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                Trusted by{" "}
                <span className="font-semibold text-foreground">3,000+ Travel Agents</span>{" "}
                across India
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((stat) => (
                <StatCounter key={stat.label} {...stat} />
              ))}
            </div>
          </motion.div>

          {/* Right - Dashboard Mockup */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="visible"
            className="relative"
          >
            <GlowOrb className="right-0 top-0 h-64 w-64" />
            <GlowOrb className="bottom-0 left-0 h-48 w-48" color="cyan" />
            <InteractiveWorldMap className="absolute -inset-4 h-[110%] w-[110%] -translate-x-[5%] opacity-60" />

            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <GlassCard className="p-4 sm:p-6" glow>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bot className="h-5 w-5 text-emerald-400" />
                    <span className="text-sm font-medium text-foreground">AI Command Center</span>
                  </div>
                  <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-1 text-xs text-emerald-400">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                    Live
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <DashboardCard
                    icon={<MapPin className="h-4 w-4" />}
                    title="AI Itinerary"
                    value="Ooty + Kodaikanal"
                    sub="5-day merged plan"
                    color="emerald"
                  />
                  <DashboardCard
                    icon={<Hotel className="h-4 w-4" />}
                    title="Live Pricing"
                    value="₹12,450"
                    sub="per person"
                    color="cyan"
                  />
                  <DashboardCard
                    icon={<Plane className="h-4 w-4" />}
                    title="Flight Deals"
                    value="₹4,200"
                    sub="Mumbai → Bangkok"
                    color="emerald"
                  />
                  <DashboardCard
                    icon={<BarChart3 className="h-4 w-4" />}
                    title="CRM Pipeline"
                    value="47 leads"
                    sub="12 hot prospects"
                    color="cyan"
                  />
                </div>

                <div className="surface-inset mt-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/20">
                      <Bot className="h-4 w-4 text-emerald-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground">AI Assistant</p>
                      <p className="mt-1 text-sm text-foreground">
                        I&apos;ve merged Ooty (2 days) + Kodaikanal (3 days) with
                        optimized transport. Proposal ready!
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {["Thailand", "Dubai", "Bali", "Ooty", "Goa"].map((dest) => (
                    <span
                      key={dest}
                      className="rounded-full border border-border bg-secondary/60 px-2.5 py-1 text-xs text-muted-foreground"
                    >
                      {dest}
                    </span>
                  ))}
                </div>
              </GlassCard>

              {/* Floating widgets */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                className="glass-card absolute -right-4 top-8 hidden p-3 sm:block"
              >
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  <div>
                    <p className="text-xs font-medium text-foreground">WhatsApp Auto</p>
                    <p className="text-[10px] text-emerald-400">Proposal sent ✓</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
                className="glass-card absolute -left-4 bottom-16 hidden border-cyan-500/30 p-3 shadow-glow-cyan sm:block"
              >
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-cyan-400" />
                  <div>
                    <p className="text-xs font-medium text-foreground">AI Confidence</p>
                    <p className="text-[10px] text-cyan-400">98% match score</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="glass-card absolute -bottom-4 right-8 hidden p-3 md:block"
              >
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-emerald-400" />
                  <div>
                    <p className="text-xs font-medium text-foreground">Route Optimized</p>
                    <p className="text-[10px] text-muted-foreground">Save ₹2,400</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DashboardCard({
  icon,
  title,
  value,
  sub,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  sub: string;
  color: "emerald" | "cyan";
}) {
  const iconBg = color === "emerald" ? "bg-emerald-500/20 text-emerald-400" : "bg-cyan-500/20 text-cyan-400";
  return (
    <div className="surface-inset transition-colors hover:border-emerald-500/25">
      <div className={`mb-2 inline-flex rounded-lg p-1.5 ${iconBg}`}>{icon}</div>
      <p className="text-[10px] text-muted-foreground">{title}</p>
      <p className="text-sm font-semibold text-foreground">{value}</p>
      <p className="text-[10px] text-muted-foreground">{sub}</p>
    </div>
  );
}
