"use client";

import { motion } from "framer-motion";
import { Bot, Users, Palette, Megaphone, TrendingUp, MessageCircle, FileText, Briefcase } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const modules = [
  { title: "AI Automation", icon: Bot, gradient: "from-emerald-500/20 to-emerald-600/5" },
  { title: "CRM", icon: Users, gradient: "from-cyan-500/20 to-cyan-600/5" },
  { title: "White Label Branding", icon: Palette, gradient: "from-emerald-500/20 to-cyan-500/5" },
  { title: "Marketing Tools", icon: Megaphone, gradient: "from-cyan-500/20 to-emerald-500/5" },
  { title: "AI Sales Copilot", icon: TrendingUp, gradient: "from-emerald-500/20 to-emerald-600/5", size: "lg" },
  { title: "WhatsApp Automation", icon: MessageCircle, gradient: "from-green-500/20 to-emerald-500/5" },
  { title: "AI Proposal Generator", icon: FileText, gradient: "from-cyan-500/20 to-cyan-600/5" },
  { title: "Travel Operations", icon: Briefcase, gradient: "from-emerald-500/20 to-cyan-500/5", size: "lg" },
];

export function AIBusinessOS() {
  return (
    <section id="business-os" className="section-surface relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 via-transparent to-cyan-500/5" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader badge="AI Business OS" title="Everything You Need To Run A" highlight="Modern Travel Business" description="One platform. Eight powerful modules. Zero operational overhead." />
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((mod) => (
            <motion.div key={mod.title} variants={fadeInUp} className={mod.size === "lg" ? "sm:col-span-2" : ""}>
              <GlassCard className={`group relative h-full overflow-hidden bg-gradient-to-br ${mod.gradient} p-6`} glow>
                <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 4, repeat: Infinity }} className="mb-4 inline-flex rounded-xl border border-border bg-secondary/60 p-3 light:bg-white/80">
                  <mod.icon className="h-6 w-6 text-emerald-400" />
                </motion.div>
                <h3 className="text-lg font-semibold text-foreground group-hover:text-emerald-400 transition-colors">{mod.title}</h3>
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-emerald-500/10 blur-2xl" />
                <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-emerald-500/20 transition-colors" />
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
