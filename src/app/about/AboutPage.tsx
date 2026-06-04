"use client";

import { motion } from "framer-motion";
import { Bot, Globe, Users, Sparkles } from "lucide-react";
import { PageShell } from "@/components/landing/LandingShell";
import { GlassCard } from "@/components/shared/GlassCard";
import { JsonLd } from "@/components/shared/JsonLd";
import { localBusinessSchema, softwareApplicationSchema } from "@/lib/seo";

export default function AboutPage() {
  return (
    <PageShell>
      <JsonLd data={[softwareApplicationSchema(), localBusinessSchema()]} />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-400">
            <Sparkles className="h-3 w-3" /> About GoGaga
          </span>
          <h1 className="text-4xl font-bold text-foreground sm:text-5xl">
            India&apos;s Smartest{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              AI Travel Platform
            </span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            GoGaga Holidays is India&apos;s leading B2B white-label travel portal, built for travel agents,
            startups, consultants, and franchise owners who want to sell smarter without running operations.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {[
            { icon: Bot, title: "AI-First", desc: "Every feature powered by intelligent automation" },
            { icon: Globe, title: "Pan-India", desc: "Serving 3,000+ travel professionals nationwide" },
            { icon: Users, title: "B2B Focus", desc: "Built exclusively for travel business owners" },
          ].map((item) => (
            <GlassCard key={item.title} className="p-6" glow>
              <item.icon className="mb-4 h-8 w-8 text-emerald-400" />
              <h3 className="font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
            </GlassCard>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
