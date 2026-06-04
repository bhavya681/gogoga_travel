"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HERO_STATS, HERO_TRUST } from "@/constants/register-data";
import { useAnimatedCounter } from "@/hooks/useAnimations";
import { RegisterDashboardPreview } from "./RegisterDashboardPreview";

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useAnimatedCounter(value);
  return (
    <div>
      <p className="text-xl font-bold text-foreground sm:text-2xl">
        <span ref={ref}>0</span>
        <span className="text-emerald-600 dark:text-emerald-400">{suffix}</span>
      </p>
      <p className="text-[11px] text-muted-foreground">{label}</p>
    </div>
  );
}

export function RegisterHero() {
  return (
    <section className="relative px-4 pb-8 pt-6 sm:px-6 lg:pb-12 lg:pt-8">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="badge-accent mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            India&apos;s #1 AI Travel Business OS
          </span>

          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem]">
            Build your{" "}
            <span className="text-gradient-animated">AI-powered</span>
            <br />
            travel empire
          </h1>

          <p className="mt-4 max-w-lg text-base text-muted-foreground sm:text-lg">
            White-label itineraries, live pricing, CRM automation, and WhatsApp proposals —
            everything agents need to sell smarter.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="glow" size="lg" asChild className="magnetic-hover">
              <a href="#register-form">
                Start Free
                <ArrowRight className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <Link href="/#ai-chatbot">Watch AI Demo</Link>
            </Button>
          </div>

          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 sm:flex sm:flex-wrap">
            {HERO_TRUST.map((t) => (
              <li key={t} className="flex items-center gap-1.5 text-xs font-medium text-foreground/90">
                <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex gap-8 border-t border-border/80 pt-6">
            {HERO_STATS.map((s) => (
              <Stat key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative hidden lg:block"
        >
          <RegisterDashboardPreview />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mx-auto mt-8 max-w-lg lg:hidden"
      >
        <RegisterDashboardPreview />
      </motion.div>
    </section>
  );
}
