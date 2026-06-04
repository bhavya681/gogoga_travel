"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bot, CheckCircle2, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { Button } from "@/components/ui/button";
import { onboardingSteps } from "@/constants/navigation-data";
import { useRegisterNav } from "@/hooks/useRegisterNav";
import { cn } from "@/lib/utils";

export function StartFreeFlow() {
  const [activeStep, setActiveStep] = useState(0);
  const goRegister = useRegisterNav();

  return (
    <section id="start-free-flow" className="section-surface relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader badge="Get Started" title="Start Free in" highlight="7 Simple Steps" description="Interactive onboarding flow — from registration to your first sale." />
        <div className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2 space-y-2">
            {onboardingSteps.map((step, i) => (
              <motion.button
                key={step.step}
                onClick={() => setActiveStep(i)}
                whileHover={{ x: 4 }}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl border p-4 text-left transition-all",
                  activeStep === i ? "border-emerald-500/30 bg-emerald-500/10 shadow-glow" : "border-border bg-secondary/50 hover:border-emerald-500/20 light:bg-white"
                )}
              >
                <div className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold", activeStep >= i ? "bg-emerald-500/20 text-emerald-400" : "bg-secondary/60 text-muted-foreground")}>
                  {activeStep > i ? <CheckCircle2 className="h-4 w-4" /> : step.step}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{step.title}</p>
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                </div>
              </motion.button>
            ))}
          </div>
          <GlassCard className="lg:col-span-3 p-8" glow>
            <div className="flex items-center gap-3 mb-6">
              <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }} className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500">
                <Bot className="h-6 w-6 text-white" />
              </motion.div>
              <div>
                <p className="font-medium text-foreground">AI Onboarding Assistant</p>
                <p className="text-xs text-emerald-400">Step {activeStep + 1} of {onboardingSteps.length}</p>
              </div>
            </div>
            <motion.div key={activeStep} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <h3 className="text-2xl font-bold text-foreground">{onboardingSteps[activeStep].title}</h3>
              <p className="mt-2 text-muted-foreground">{onboardingSteps[activeStep].description}</p>
              <div className="mt-6 h-2 overflow-hidden rounded-full bg-secondary/60 light:bg-slate-200">
                <motion.div initial={{ width: 0 }} animate={{ width: `${((activeStep + 1) / onboardingSteps.length) * 100}%` }} className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500" />
              </div>
              <div className="mt-8 flex gap-3">
                <Button variant="glow" onClick={goRegister}><Sparkles className="h-4 w-4" />Start Free Now</Button>
                {activeStep < onboardingSteps.length - 1 && (
                  <Button variant="secondary" onClick={() => setActiveStep((s) => s + 1)}>Next Step</Button>
                )}
              </div>
            </motion.div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
