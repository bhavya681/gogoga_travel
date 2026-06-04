"use client";

import { motion } from "framer-motion";
import {
  Users,
  Ticket,
  Bell,
  MessageCircle,
  BarChart3,
  Bot,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { useAnimatedCounter } from "@/hooks/useAnimations";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const pipelineStages = [
  { stage: "New Leads", count: 24, color: "bg-slate-500" },
  { stage: "Contacted", count: 18, color: "bg-cyan-500" },
  { stage: "Proposal Sent", count: 12, color: "bg-emerald-500" },
  { stage: "Negotiation", count: 8, color: "bg-emerald-400" },
  { stage: "Closed Won", count: 5, color: "bg-emerald-300" },
];

const crmFeatures = [
  {
    icon: Ticket,
    title: "AI Ticket Automation",
    description: "Auto-route and resolve support tickets with AI",
    stat: "89% auto-resolved",
  },
  {
    icon: Bell,
    title: "Follow-up Reminders",
    description: "Smart reminders based on lead behavior",
    stat: "3x conversion boost",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Campaigns",
    description: "Automated drip campaigns via WhatsApp",
    stat: "67% open rate",
  },
  {
    icon: Bot,
    title: "AI Support Routing",
    description: "Route queries to the right agent instantly",
    stat: "< 2min response",
  },
];

function AnimatedStat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useAnimatedCounter(value);
  return (
    <div>
      <div className="text-3xl font-bold text-foreground">
        <span ref={ref}>0</span>
        <span className="text-emerald-400">{suffix}</span>
      </div>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

export function CRMSection() {
  return (
    <section id="crm" className="section-surface relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="CRM & Automation"
          title="Manage Leads Like a"
          highlight="Pro"
          description="AI-powered CRM with lead scoring, automated follow-ups, and WhatsApp integration."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Pipeline */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <GlassCard className="p-6" glow>
              <div className="mb-6 flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-semibold text-foreground">
                  <Users className="h-5 w-5 text-emerald-400" />
                  Lead Pipeline
                </h3>
                <span className="flex items-center gap-1 text-xs text-emerald-400">
                  <TrendingUp className="h-3 w-3" />
                  +23% this month
                </span>
              </div>

              <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
                {pipelineStages.map((stage, index) => (
                  <motion.div
                    key={stage.stage}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="min-w-[120px] flex-1"
                  >
                    <div className={`mb-2 h-2 rounded-full ${stage.color} opacity-80`} style={{ width: `${(stage.count / 24) * 100}%`, minWidth: "40px" }} />
                    <p className="text-xs text-muted-foreground">{stage.stage}</p>
                    <p className="text-lg font-bold text-foreground">{stage.count}</p>
                  </motion.div>
                ))}
              </div>

              {/* Chart mockup */}
              <div className="relative h-40 rounded-xl border border-border bg-secondary/50 p-4">
                <div className="flex h-full items-end justify-between gap-2">
                  {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((height, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${height}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05, duration: 0.5 }}
                      className="flex-1 rounded-t bg-gradient-to-t from-emerald-500/40 to-emerald-400/80"
                    />
                  ))}
                </div>
                <div className="absolute bottom-2 left-4 text-[10px] text-muted-foreground">
                  Revenue Analytics — Last 12 months
                </div>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-4">
                <AnimatedStat value={47} suffix="" label="Active Leads" />
                <AnimatedStat value={12} suffix="" label="Hot Prospects" />
                <AnimatedStat value={89} suffix="%" label="AI Lead Score Avg" />
              </div>
            </GlassCard>
          </motion.div>

          {/* Feature cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {crmFeatures.map((feature) => (
              <motion.div key={feature.title} variants={fadeInUp}>
                <GlassCard className="group p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20">
                      <feature.icon className="h-5 w-5 text-emerald-400" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium text-foreground group-hover:text-emerald-400 transition-colors">
                          {feature.title}
                        </h4>
                        <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">{feature.description}</p>
                      <span className="mt-2 inline-block rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-400">
                        {feature.stat}
                      </span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}

            <GlassCard className="p-4">
              <div className="flex items-center gap-3">
                <BarChart3 className="h-5 w-5 text-cyan-400" />
                <div>
                  <p className="text-sm font-medium text-foreground">AI Upsell Engine</p>
                  <p className="text-xs text-muted-foreground">Suggests add-ons based on client profile</p>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
