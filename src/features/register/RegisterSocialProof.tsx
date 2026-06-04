"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Star } from "lucide-react";
import { FAQ_ITEMS, PARTNER_LOGOS, TESTIMONIALS } from "@/constants/register-data";
import { useAnimatedCounter } from "@/hooks/useAnimations";
import { cn } from "@/lib/utils";

export function RegisterSocialProof() {
  const [idx, setIdx] = useState(0);
  const [faq, setFaq] = useState<number | null>(null);
  const agentsRef = useAnimatedCounter(3000);

  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, []);

  const t = TESTIMONIALS[idx];

  return (
    <section className="relative border-t border-border/60 px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-12">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Trusted by industry leaders</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 opacity-70">
            {PARTNER_LOGOS.map((logo) => (
              <span key={logo} className="text-sm font-semibold text-foreground/80">{logo}</span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-10 rounded-2xl border border-border bg-card/50 py-8 backdrop-blur-sm">
          <div className="text-center">
            <p className="text-3xl font-bold text-foreground">
              <span ref={agentsRef}>0</span>+
            </p>
            <p className="text-xs text-muted-foreground">Active agents</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-foreground">50K+</p>
            <p className="text-xs text-muted-foreground">Trips planned</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-foreground">4.9</p>
            <p className="flex justify-center gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
              ))}
            </p>
          </div>
        </div>

        <div className="relative mx-auto max-w-2xl overflow-hidden rounded-2xl glass-premium p-6 text-center">
          <AnimatePresence mode="wait">
            <motion.div key={idx} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <div className="mb-2 flex justify-center gap-0.5">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">&ldquo;{t.quote}&rdquo;</p>
              <p className="mt-4 font-semibold text-foreground">{t.name}</p>
              <p className="text-xs text-muted-foreground">{t.role} · {t.city}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-4 flex justify-center gap-1.5">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIdx(i)}
                className={cn("h-1.5 rounded-full transition-all", i === idx ? "w-6 bg-emerald-500" : "w-1.5 bg-border")}
              />
            ))}
          </div>
        </div>

        <div className="mx-auto max-w-xl">
          <h3 className="mb-4 text-center text-sm font-semibold text-foreground">FAQ</h3>
          <div className="space-y-2">
            {FAQ_ITEMS.map((item, i) => (
              <div key={item.q} className="rounded-xl border border-border bg-card/60">
                <button
                  type="button"
                  onClick={() => setFaq(faq === i ? null : i)}
                  className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-foreground"
                >
                  {item.q}
                  <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform", faq === i && "rotate-180")} />
                </button>
                {faq === i && (
                  <p className="border-t border-border px-4 pb-3 text-xs leading-relaxed text-muted-foreground">{item.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
