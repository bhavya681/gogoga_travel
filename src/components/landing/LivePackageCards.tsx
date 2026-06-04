"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Star, Plane, Heart, TrendingUp, Clock } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { packageCards } from "@/constants/navigation-data";
import { staggerContainer, fadeInUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

export function LivePackageCards() {
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [compare, setCompare] = useState<Set<number>>(new Set());

  return (
    <section id="packages" className="section-surface relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader badge="Live Packages" title="AI-Curated" highlight="Travel Packages" description="Dynamic package showcase with live pricing, AI scores, and trending destinations." />
        <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {packageCards.map((pkg, i) => (
            <motion.div key={pkg.title} variants={fadeInUp}>
              <GlassCard className="group overflow-hidden" glow>
                <div className={cn("relative h-44 bg-gradient-to-br p-5", pkg.gradient)}>
                  {pkg.trending && (
                    <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-emerald-500/90 px-2 py-0.5 text-[10px] font-medium text-white">
                      <TrendingUp className="h-3 w-3" /> Trending
                    </span>
                  )}
                  <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full border border-border bg-black/30 px-2 py-0.5 text-[10px] text-emerald-300 backdrop-blur-sm">
                    <Sparkles className="h-3 w-3" /> AI {pkg.aiScore}%
                  </span>
                  <div className="absolute bottom-3 left-3">
                    <p className="text-xs text-foreground/80">{pkg.type}</p>
                    <p className="text-lg font-bold text-foreground">{pkg.title}</p>
                    <p className="text-xs text-foreground/90">{pkg.destination}</p>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{pkg.duration}</span>
                      <span className="flex items-center gap-1"><Star className="h-3 w-3 fill-emerald-400 text-emerald-400" />{pkg.rating}</span>
                      {pkg.flight && <span className="flex items-center gap-1"><Plane className="h-3 w-3" />Flights</span>}
                    </div>
                    <motion.span animate={{ opacity: [1, 0.7, 1] }} transition={{ duration: 2, repeat: Infinity }} className="text-lg font-bold text-emerald-400">{pkg.price}</motion.span>
                  </div>
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setFavorites((f) => {
                        const n = new Set(f);
                        if (n.has(i)) n.delete(i); else n.add(i);
                        return n;
                      })} className={cn("flex-1 rounded-lg border py-1.5 text-xs transition-colors", favorites.has(i) ? "border-red-500/30 bg-red-500/10 text-red-400" : "border-border text-muted-foreground hover:border-emerald-500/30")}>
                      <Heart className={cn("mx-auto h-3.5 w-3.5", favorites.has(i) && "fill-red-400")} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setCompare((c) => {
                        const n = new Set(c);
                        if (n.has(i)) n.delete(i); else n.add(i);
                        return n;
                      })} className={cn("flex-1 rounded-lg border py-1.5 text-xs", compare.has(i) ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-400" : "border-border text-muted-foreground")}>Compare</button>
                    <button className="flex-1 rounded-lg bg-emerald-500/20 py-1.5 text-xs text-emerald-400 hover:bg-emerald-500/30">View</button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
