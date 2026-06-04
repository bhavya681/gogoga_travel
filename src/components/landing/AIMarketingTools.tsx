"use client";

import { motion } from "framer-motion";
import { Image, Share2, MessageCircle, PenTool, Mail, Bell } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { staggerContainer, fadeInUp } from "@/lib/animations";

const tools = [
  { title: "Flyer Generator", icon: Image, desc: "AI-generated travel flyers" },
  { title: "Social Media Creatives", icon: Share2, desc: "Instagram & Facebook posts" },
  { title: "WhatsApp Campaign Builder", icon: MessageCircle, desc: "Automated drip campaigns" },
  { title: "AI Ad Copy Generator", icon: PenTool, desc: "Google & Meta ad copy" },
  { title: "AI Email Templates", icon: Mail, desc: "Professional email sequences" },
  { title: "AI Follow-up Generator", icon: Bell, desc: "Smart follow-up messages" },
];

export function AIMarketingTools() {
  return (
    <section id="marketing" className="section-surface relative">
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 via-transparent to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader badge="Marketing Tools" title="AI-Powered" highlight="Marketing Suite" description="Generate flyers, social posts, WhatsApp campaigns, and ad copy with AI." />
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool) => (
            <motion.div key={tool.title} variants={fadeInUp}>
              <GlassCard className="group p-6" glow hover>
                <motion.div whileHover={{ rotate: 5, scale: 1.1 }} className="mb-4 inline-flex rounded-xl border border-border bg-emerald-500/10 p-3 light:bg-emerald-50">
                  <tool.icon className="h-5 w-5 text-emerald-400" />
                </motion.div>
                <h3 className="font-semibold text-foreground group-hover:text-emerald-400 transition-colors">{tool.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{tool.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
