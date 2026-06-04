"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Zap } from "lucide-react";
import { liveActivities } from "@/constants/navigation-data";

export function RealTimeActivityFeed() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % liveActivities.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const activity = liveActivities[index];

  return (
    <div className="fixed bottom-24 left-4 z-40 hidden md:block">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -20, scale: 0.95 }}
          className="flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-slate-950/90 px-4 py-3 shadow-glow backdrop-blur-xl light:bg-white/95 light:shadow-lg"
        >
          <div className="relative">
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <Zap className="h-4 w-4 text-emerald-400" />
          </div>
          <div>
            <p className="flex items-center gap-1 text-[10px] font-medium text-emerald-400">
              <span className="h-1 w-1 rounded-full bg-emerald-400 animate-pulse" /> LIVE
            </p>
            <p className="text-xs text-foreground">
              <span className="font-medium">{activity.user}</span>
              {activity.location && <span className="text-muted-foreground"> from {activity.location}</span>}
              {" "}{activity.action}
            </p>
          </div>
          <Sparkles className="h-3 w-3 text-emerald-400/50" />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
