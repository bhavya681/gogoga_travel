"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Bot, Loader2, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { usePlatformStore } from "@/store/platform-store";
import { cn } from "@/lib/utils";

export function RegisterModal() {
  const { registerOpen, closeRegister, openLogin } = usePlatformStore();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [step, setStep] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
    setSuccess(true);
    setTimeout(() => {
      closeRegister();
      setSuccess(false);
      openLogin("verify-email");
    }, 2000);
  };

  if (!registerOpen) return null;

  return (
    <AnimatePresence>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div className="absolute inset-0 bg-background/80 backdrop-blur-md" onClick={closeRegister} />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-border bg-card/95 shadow-elevated backdrop-blur-2xl"
        >
          <button onClick={closeRegister} className="absolute right-4 top-4 z-10 rounded-lg p-2 text-muted-foreground"><X className="h-5 w-5" /></button>

          <div className="p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500">
                <Bot className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">Start Free Trial</h2>
                <p className="text-xs text-emerald-400">AI onboarding assistant included</p>
              </div>
            </div>

            {/* Step indicator */}
            <div className="mb-6 flex gap-1">
              {[0, 1, 2].map((s) => (
                <div key={s} className={cn("h-1 flex-1 rounded-full transition-colors", s <= step ? "bg-emerald-500" : "bg-secondary/60 light:bg-slate-200")} />
              ))}
            </div>

            {success ? (
              <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                <p className="mt-4 font-semibold text-foreground">Account created!</p>
                <p className="text-sm text-muted-foreground">Redirecting to email verification...</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {step === 0 && (
                  <>
                    <Input label="Full Name" required />
                    <Input label="Agency Name" required />
                    <Button type="button" variant="glow" className="w-full" onClick={() => setStep(1)}>Continue <ArrowRight className="h-4 w-4" /></Button>
                  </>
                )}
                {step === 1 && (
                  <>
                    <Input label="Email Address" type="email" required />
                    <Input label="Phone Number" type="tel" required />
                    <div className="flex gap-2">
                      <Button type="button" variant="secondary" className="flex-1" onClick={() => setStep(0)}>Back</Button>
                      <Button type="button" variant="glow" className="flex-1" onClick={() => setStep(2)}>Continue</Button>
                    </div>
                  </>
                )}
                {step === 2 && (
                  <>
                    <Input label="Password" type="password" required />
                    <Input label="Confirm Password" type="password" required />
                    <Button type="submit" variant="glow" className="w-full" disabled={loading}>
                      {loading ? <><Loader2 className="h-4 w-4 animate-spin" />Creating account...</> : <><Sparkles className="h-4 w-4" />Start Free Trial</>}
                    </Button>
                  </>
                )}
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
