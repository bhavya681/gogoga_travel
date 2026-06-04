"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Bot, CheckCircle2 } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { aiRecommendations } from "@/constants/navigation-data";
import { cn } from "@/lib/utils";

export function AISmartRecommendation() {
  const [selected, setSelected] = useState(0);
  const rec = aiRecommendations[selected];

  return (
    <section className="section-surface relative">
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-emerald-500/5" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader badge="AI Recommendations" title="How AI Intelligently" highlight="Combines Destinations" description='User searches "Ooty 5 days" — AI suggests optimal multi-destination combos.' />
        <div className="grid gap-8 lg:grid-cols-2">
          <GlassCard className="p-6" glow>
            <p className="mb-4 rounded-xl border border-border bg-secondary/50 p-4 text-foreground">
              &quot;I want a <span className="text-emerald-400 font-semibold">5-day trip to Ooty</span>&quot;
            </p>
            <div className="space-y-2">
              {aiRecommendations.map((r, i) => (
                <button key={r.combo} onClick={() => setSelected(i)} className={cn("flex w-full items-center justify-between rounded-xl border p-3 text-left transition-all", selected === i ? "border-emerald-500/30 bg-emerald-500/10" : "border-border bg-secondary/50 hover:border-emerald-500/20 light:bg-white")}>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-emerald-400" />
                    <span className="text-sm font-medium text-foreground">{r.combo}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-emerald-400">{r.match}% match</p>
                    <p className="text-[10px] text-muted-foreground">Save {r.savings}</p>
                  </div>
                </button>
              ))}
            </div>
          </GlassCard>
          <GlassCard className="p-6" glow>
            <div className="relative mb-6 h-48 rounded-xl border border-border bg-slate-900/50 overflow-hidden">
              <svg viewBox="0 0 400 200" className="h-full w-full opacity-60 p-4">
                <motion.path d="M 40 100 Q 120 60 200 100 T 360 80" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="6 3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }} />
              </svg>
              <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                {rec.combo.split(" + ").map((loc) => (
                  <div key={loc} className="text-center">
                    <div className="mx-auto mb-1 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20"><MapPin className="h-3 w-3 text-emerald-400" /></div>
                    <p className="text-[10px] text-foreground">{loc.trim()}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-4">
              <Bot className="h-5 w-5 text-cyan-400 shrink-0" />
              <div>
                <p className="text-sm font-medium text-foreground">AI Selected: {rec.combo}</p>
                <p className="mt-1 text-xs text-muted-foreground">{rec.days} • {rec.match}% confidence • {rec.savings} saved on transport</p>
              </div>
              <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
