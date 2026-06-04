"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, MapPin, DollarSign, BarChart3, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { useAnimatedCounter } from "@/hooks/useAnimations";

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useAnimatedCounter(value);
  return (
    <div className="text-center">
      <p className="text-2xl font-bold text-foreground"><span ref={ref}>0</span><span className="text-emerald-400">{suffix}</span></p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

export function AIAnalytics() {
  return (
    <section id="analytics" className="section-surface relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader badge="AI Analytics" title="Business Intelligence" highlight="Dashboard" description="Revenue graphs, booking trends, AI sales predictions — all in real-time." />
        <div className="grid gap-6 lg:grid-cols-3">
          <GlassCard className="lg:col-span-2 p-6" glow>
            <div className="mb-4 flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-semibold text-foreground"><BarChart3 className="h-5 w-5 text-emerald-400" />Revenue Analytics</h3>
              <span className="flex items-center gap-1 text-xs text-emerald-400"><TrendingUp className="h-3 w-3" />+23% this month</span>
            </div>
            <div className="flex h-48 items-end gap-2">
              {[35, 55, 42, 70, 58, 85, 65, 92, 78, 88, 72, 95].map((h, i) => (
                <motion.div key={i} initial={{ height: 0 }} whileInView={{ height: `${h}%` }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="flex-1 rounded-t bg-gradient-to-t from-emerald-500/40 to-emerald-400/80" />
              ))}
            </div>
            <div className="mt-4 grid grid-cols-4 gap-4">
              <Stat value={847} suffix="K" label="Revenue (₹)" />
              <Stat value={156} suffix="" label="Bookings" />
              <Stat value={34} suffix="%" label="Conversion" />
              <Stat value={12} suffix="" label="Top Dest." />
            </div>
          </GlassCard>
          <div className="space-y-4">
            {[
              { icon: Sparkles, title: "AI Sales Prediction", value: "₹12.4L next month", color: "text-cyan-400" },
              { icon: MapPin, title: "Top Destination", value: "Thailand (34 bookings)", color: "text-emerald-400" },
              { icon: Users, title: "Lead Conversion", value: "34% (+8% vs last month)", color: "text-emerald-400" },
              { icon: DollarSign, title: "Avg. Booking Value", value: "₹54,200", color: "text-cyan-400" },
            ].map((card) => (
              <GlassCard key={card.title} className="p-4">
                <div className="flex items-center gap-3">
                  <card.icon className={`h-5 w-5 ${card.color}`} />
                  <div>
                    <p className="text-xs text-muted-foreground">{card.title}</p>
                    <p className="text-sm font-medium text-foreground">{card.value}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
