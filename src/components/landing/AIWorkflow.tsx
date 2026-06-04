"use client";

import { motion } from "framer-motion";
import {
  MessageSquare,
  Clock,
  Calculator,
  Sparkles,
  FileText,
  Bot,
  Search,
  Hotel,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const steps = [
  { step: 1, title: "User enters trip", description: "Destination, dates, budget, travelers", icon: MessageSquare },
  { step: 2, title: "AI asks questions", description: "Smart contextual follow-up questions", icon: Bot },
  { step: 3, title: "AI checks nearby destinations", description: "Scans 500+ destinations within radius", icon: Search },
  { step: 4, title: "AI validates timing feasibility", description: "Seasonality, weather, festivals", icon: Clock },
  { step: 5, title: "AI calculates hotel cost", description: "Live rates with markup controls", icon: Hotel },
  { step: 6, title: "AI calculates transport cost", description: "Flights, trains, cabs with live APIs", icon: Calculator },
  { step: 7, title: "AI optimizes itinerary", description: "Day-by-day scheduling optimization", icon: Sparkles },
  { step: 8, title: "AI generates branded proposal", description: "PDF with pricing, terms, branding", icon: FileText },
];

export function AIWorkflow() {
  return (
    <section id="how-it-works" className="section-surface section-muted relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="AI Workflow"
          title="From Query to"
          highlight="Proposal in Minutes"
          description="Eight intelligent steps powered by AI — fully automated, fully branded."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="relative"
        >
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-emerald-500/50 via-cyan-500/30 to-transparent lg:block" />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <motion.div key={step.step} variants={fadeInUp} className="relative">
                <div className="group relative rounded-2xl border border-border bg-secondary/50 p-6 backdrop-blur-sm transition-all hover:border-emerald-500/30 hover:shadow-glow">
                  <div className="mb-4 flex items-center justify-between">
                    <motion.div
                      animate={{
                        boxShadow: [
                          "0 0 0 0 rgba(16,185,129,0.4)",
                          "0 0 0 8px rgba(16,185,129,0)",
                        ],
                      }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/20"
                    >
                      <step.icon className="h-4 w-4 text-emerald-400" />
                    </motion.div>
                    <span className="text-xs font-bold text-emerald-400/60">STEP {step.step}</span>
                  </div>
                  <h3 className="mb-2 font-semibold text-foreground group-hover:text-emerald-400 transition-colors">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                  <motion.div
                    animate={{ y: [-3, 3, -3] }}
                    transition={{ duration: 3, repeat: Infinity, delay: index * 0.2 }}
                    className="absolute -right-2 -top-2 hidden h-4 w-4 rounded-full bg-cyan-400/50 blur-sm lg:block"
                  />
                </div>
                {index < steps.length - 1 && (
                  <div className="mx-auto my-2 h-6 w-px bg-gradient-to-b from-emerald-500/50 to-transparent md:hidden" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
