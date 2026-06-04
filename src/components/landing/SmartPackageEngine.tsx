"use client";

import { motion } from "framer-motion";
import {
  Bot,
  MapPin,
  ArrowRight,
  Car,
  Hotel,
  Clock,
  Sparkles,
  CheckCircle2,
  Timer,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const timeline = [
  { day: "Day 1-2", location: "Ooty", activities: "Botanical Gardens, Tea Estate, Doddabetta Peak", duration: "2 days" },
  { day: "Day 3", location: "Transfer", activities: "Scenic drive to Kodaikanal (120 km, 4 hrs)", duration: "4 hrs" },
  { day: "Day 4-5", location: "Kodaikanal", activities: "Coaker's Walk, Pillar Rocks, Lake Boating", duration: "2 days" },
];

export function SmartPackageEngine() {
  return (
    <section id="smart-package-engine" className="section-surface section-muted relative overflow-hidden">
      <div id="ai-planner" className="absolute -top-24" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 via-transparent to-cyan-500/5" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Smart Package Engine"
          title="Intelligent Package"
          highlight="Merging System"
          description="AI detects nearby destinations, merges packages, calculates transport costs, and optimizes travel duration automatically."
        />

        <div className="grid items-start gap-8 lg:grid-cols-2">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            <motion.div variants={fadeInUp}>
              <GlassCard className="p-6">
                <div className="mb-4 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/20">
                    <Bot className="h-4 w-4 text-emerald-400" />
                  </div>
                  <span className="text-sm font-medium text-foreground">User Request</span>
                </div>
                <p className="rounded-xl border border-border bg-secondary/50 p-4 text-foreground">
                  &quot;I want a <span className="text-emerald-400 font-semibold">5-day trip to Ooty</span> for a family of 4, budget ₹80,000&quot;
                </p>
              </GlassCard>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <GlassCard className="p-6" glow>
                <div className="mb-4 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-cyan-400" />
                  <span className="text-sm font-medium text-cyan-400">AI Package Detection</span>
                </div>
                <div className="space-y-3">
                  <DetectionItem label="2-day Ooty package found" confidence={96} status="matched" />
                  <DetectionItem label="3-day Kodaikanal nearby (120 km)" confidence={94} status="nearby" />
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    <span className="text-sm font-medium text-emerald-400">
                      AI Merge: Ooty + Kodaikanal (5 days)
                    </span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <GlassCard className="p-6">
                <h4 className="mb-4 text-sm font-medium text-foreground">Transport & Cost Estimation</h4>
                <div className="space-y-2">
                  {[
                    { label: "Hotels (4N)", value: "₹32,000" },
                    { label: "Transport (120 km)", value: "₹8,400" },
                    { label: "Activities", value: "₹12,000" },
                    { label: "Meals", value: "₹16,000" },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{item.label}</span>
                      <span className="text-foreground">{item.value}</span>
                    </div>
                  ))}
                  <div className="border-t border-border pt-2 flex justify-between">
                    <span className="font-medium text-foreground">Total</span>
                    <span className="font-bold text-emerald-400">₹68,400</span>
                  </div>
                  <p className="text-xs text-emerald-400">₹11,600 under budget ✓</p>
                </div>
                <div className="mt-4 flex items-center gap-2 rounded-lg border border-cyan-500/20 bg-cyan-500/10 px-3 py-2">
                  <Timer className="h-4 w-4 text-cyan-400" />
                  <span className="text-xs text-cyan-400">Total travel duration: 5 days • 4 hrs transfer</span>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard className="p-6" glow>
              <div className="relative mb-8 h-48 rounded-xl border border-border bg-slate-900/50 p-4 overflow-hidden">
                <div className="absolute inset-0 opacity-30">
                  <svg viewBox="0 0 400 200" className="h-full w-full">
                    <motion.path
                      d="M 50 100 Q 150 50 200 100 T 350 80"
                      fill="none"
                      stroke="url(#routeGradient)"
                      strokeWidth="2"
                      strokeDasharray="8 4"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 2, ease: "easeInOut" }}
                    />
                    <defs>
                      <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#10b981" />
                        <stop offset="100%" stopColor="#06b6d4" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                <motion.div
                  animate={{ x: [0, 120, 240] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute top-1/2 left-8 -translate-y-1/2"
                >
                  <Car className="h-5 w-5 text-emerald-400" />
                </motion.div>
                <div className="relative flex h-full items-center justify-between px-4">
                  <RouteNode label="Ooty" sub="Day 1-2" active />
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  <RouteNode label="Transfer" sub="120 km" />
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                  <RouteNode label="Kodaikanal" sub="Day 4-5" active />
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="mb-6 rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-4"
              >
                <div className="flex items-start gap-3">
                  <Bot className="h-5 w-5 shrink-0 text-cyan-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-foreground">AI Recommendation</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Merging Kodaikanal adds 3 days of hill station experience with only
                      ₹8,400 extra transport. 94% match for family trips.
                    </p>
                  </div>
                </div>
              </motion.div>

              <h4 className="mb-4 flex items-center gap-2 text-sm font-medium text-foreground">
                <Clock className="h-4 w-4 text-emerald-400" />
                Smart Itinerary Timeline
              </h4>
              <div className="space-y-4">
                {timeline.map((item, index) => (
                  <motion.div
                    key={item.day}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 }}
                    className="flex gap-4"
                  >
                    <div className="flex flex-col items-center">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/20 text-xs font-bold text-emerald-400">
                        {index + 1}
                      </div>
                      {index < timeline.length - 1 && (
                        <div className="mt-1 h-full w-px bg-gradient-to-b from-emerald-500/50 to-transparent" />
                      )}
                    </div>
                    <div className="flex-1 pb-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-emerald-400">{item.day}</span>
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm font-medium text-foreground">{item.location}</span>
                        </div>
                        <span className="text-[10px] text-muted-foreground">{item.duration}</span>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">{item.activities}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-xl border border-border bg-secondary/50 p-3">
                <Hotel className="h-4 w-4 text-emerald-400" />
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">Hotel Switching</p>
                  <p className="text-sm text-foreground">Checkout Ooty → Check-in Kodaikanal (Seamless)</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DetectionItem({
  label,
  confidence,
  status,
}: {
  label: string;
  confidence: number;
  status: "matched" | "nearby";
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-border bg-secondary/50 px-3 py-2">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span
        className={`rounded-full px-2 py-0.5 text-xs ${
          status === "matched"
            ? "bg-emerald-500/20 text-emerald-400"
            : "bg-cyan-500/20 text-cyan-400"
        }`}
      >
        {confidence}% match
      </span>
    </div>
  );
}

function RouteNode({ label, sub, active }: { label: string; sub: string; active?: boolean }) {
  return (
    <div className="text-center">
      <div
        className={`mx-auto mb-1 flex h-10 w-10 items-center justify-center rounded-full border ${
          active
            ? "border-emerald-500/50 bg-emerald-500/20 shadow-glow"
            : "border-border bg-secondary/50"
        }`}
      >
        <MapPin className={`h-4 w-4 ${active ? "text-emerald-400" : "text-muted-foreground"}`} />
      </div>
      <p className="text-xs font-medium text-foreground">{label}</p>
      <p className="text-[10px] text-muted-foreground">{sub}</p>
    </div>
  );
}
