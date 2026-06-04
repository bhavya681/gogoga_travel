"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { partnerLogos } from "@/constants/navigation-data";
import { useAnimatedCounter } from "@/hooks/useAnimations";

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useAnimatedCounter(value);
  return (
    <div className="text-center">
      <p className="text-3xl font-bold text-foreground"><span ref={ref}>0</span><span className="text-emerald-400">{suffix}</span></p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

export function TrustSocialProof() {
  return (
    <section className="section-surface section-muted relative border-y border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader badge="Trusted By" title="India's Leading" highlight="Travel Professionals" />
        <div className="mb-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
          <Counter value={3000} suffix="+" label="Travel Agents" />
          <Counter value={50000} suffix="+" label="Trips Planned" />
          <Counter value={98} suffix="%" label="AI Accuracy" />
          <Counter value={150} suffix="+" label="Partner Airlines" />
        </div>
        <div className="overflow-hidden">
          <motion.div animate={{ x: [0, -1200] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="flex gap-12 whitespace-nowrap">
            {[...partnerLogos, ...partnerLogos].map((logo, i) => (
              <span key={i} className="text-lg font-semibold text-slate-600 light:text-muted-foreground">{logo}</span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
