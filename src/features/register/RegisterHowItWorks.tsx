"use client";

import { motion } from "framer-motion";
import { HOW_IT_WORKS } from "@/constants/register-data";
import { cn } from "@/lib/utils";

export function RegisterHowItWorks() {
  return (
    <section className="relative px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">How it works</p>
          <h2 className="mt-2 text-3xl font-bold text-foreground">From signup to first sale</h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 top-8 bottom-8 w-px bg-gradient-to-b from-emerald-500/50 via-cyan-500/30 to-transparent sm:left-1/2 sm:-translate-x-px" />

          <div className="space-y-6 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-x-12 sm:gap-y-8 lg:grid-cols-3">
            {HOW_IT_WORKS.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -16 : 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative flex gap-4 sm:block sm:text-center"
              >
                <div
                  className={cn(
                    "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold sm:mx-auto",
                    i === 0
                      ? "border-emerald-500 bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)]"
                      : "border-border bg-card text-foreground"
                  )}
                >
                  {step.step}
                </div>
                <div className="sm:mt-3">
                  <h3 className="font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
