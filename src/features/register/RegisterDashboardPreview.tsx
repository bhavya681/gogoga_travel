"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  Bot,
  FileText,
  Hotel,
  MapPin,
  MessageCircle,
  Plane,
  Sparkles,
} from "lucide-react";

const float = (delay: number, y = 12) => ({
  y: [-y / 2, y / 2, -y / 2],
  transition: { duration: 4 + delay * 0.5, repeat: Infinity, ease: "easeInOut" as const, delay },
});

export function RegisterDashboardPreview() {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-lg lg:max-w-none">
      <div className="absolute inset-4 rounded-3xl bg-gradient-to-br from-emerald-500/10 via-transparent to-cyan-500/10 blur-2xl" />

      <motion.div
        animate={float(0)}
        className="glass-premium absolute left-0 top-0 z-10 w-[55%] p-3 sm:p-4"
      >
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="h-4 w-4 text-emerald-500" />
            <span className="text-xs font-semibold text-foreground">AI Command Center</span>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-600 dark:text-emerald-400">
            <span className="h-1 w-1 animate-pulse rounded-full bg-emerald-500" />
            Live
          </span>
        </div>
        <div className="space-y-2">
          <div className="rounded-lg border border-border/60 bg-secondary/40 p-2">
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-emerald-500" />
              <div>
                <p className="text-[10px] text-muted-foreground">Itinerary</p>
                <p className="text-xs font-semibold text-foreground">Ooty + Kodaikanal · 5D</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-border/60 bg-secondary/40 p-2">
              <Hotel className="mb-1 h-3.5 w-3.5 text-cyan-500" />
              <p className="text-[10px] text-muted-foreground">Hotels</p>
              <p className="text-xs font-bold text-foreground">₹12,450</p>
            </div>
            <div className="rounded-lg border border-border/60 bg-secondary/40 p-2">
              <Plane className="mb-1 h-3.5 w-3.5 text-emerald-500" />
              <p className="text-[10px] text-muted-foreground">Flights</p>
              <p className="text-xs font-bold text-foreground">₹4,200</p>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={float(0.6, 10)}
        className="glass-premium absolute right-0 top-[18%] z-20 w-[48%] border-cyan-500/20 p-3"
      >
        <div className="flex items-center gap-2">
          <MessageCircle className="h-4 w-4 text-emerald-500" />
          <div>
            <p className="text-xs font-semibold text-foreground">WhatsApp Auto</p>
            <p className="text-[10px] text-emerald-600 dark:text-emerald-400">Proposal sent ✓</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={float(1.2, 8)}
        className="glass-premium absolute bottom-[28%] left-[8%] z-20 w-[44%] p-3"
      >
        <div className="flex items-end gap-1 h-12">
          {[40, 65, 45, 80, 55, 90].map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-sm bg-gradient-to-t from-emerald-500/80 to-cyan-400/60"
              animate={{ height: [`${h}%`, `${h + 15}%`, `${h}%`] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.15 }}
            />
          ))}
        </div>
        <p className="mt-2 text-[10px] font-medium text-muted-foreground">Revenue · +34% this week</p>
      </motion.div>

      <motion.div
        animate={float(0.3, 14)}
        className="glass-premium absolute bottom-0 right-0 z-30 w-[52%] p-3"
      >
        <div className="flex items-center gap-2">
          <FileText className="h-4 w-4 text-cyan-500" />
          <div>
            <p className="text-xs font-semibold text-foreground">Proposal Preview</p>
            <p className="text-[10px] text-muted-foreground">Maldives · 4N/5D · Branded PDF</p>
          </div>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500"
            animate={{ width: ["30%", "85%", "30%"] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </div>
      </motion.div>

      <motion.div
        animate={float(1.5, 6)}
        className="absolute right-[20%] top-[42%] z-0 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 shadow-glow"
      >
        <Sparkles className="h-5 w-5 text-white" />
      </motion.div>

      <motion.div
        animate={float(0.9)}
        className="glass-premium absolute left-[42%] top-[38%] z-[5] flex items-center gap-2 px-3 py-2"
      >
        <BarChart3 className="h-3.5 w-3.5 text-emerald-500" />
        <span className="text-[10px] font-medium text-foreground">47 leads · 12 hot</span>
      </motion.div>
    </div>
  );
}
