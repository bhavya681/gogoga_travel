"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { REGISTER_FEATURES } from "@/constants/register-data";
import { cn } from "@/lib/utils";

export function RegisterFeatures() {
  const gridRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const cards = gridRef.current?.querySelectorAll(".feature-glow-card");
    cards?.forEach((card) => {
      const rect = (card as HTMLElement).getBoundingClientRect();
      (card as HTMLElement).style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      (card as HTMLElement).style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  };

  return (
    <section className="relative px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Platform</p>
          <h2 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
            Everything to run an <span className="text-gradient">AI travel business</span>
          </h2>
        </motion.div>

        <div
          ref={gridRef}
          onMouseMove={onMove}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
          {REGISTER_FEATURES.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className={cn("feature-glow-card group p-4", `bg-gradient-to-br ${f.gradient}`)}
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-border/60 bg-card/80 shadow-sm transition-transform group-hover:scale-110 group-hover:border-emerald-500/30">
                <f.icon className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h3 className="text-sm font-semibold text-foreground group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                {f.title}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
