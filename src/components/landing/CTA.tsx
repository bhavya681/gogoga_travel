"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Bot, Calendar, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FloatingParticles, AnimatedBlobs } from "@/components/shared/FloatingParticles";
import { usePlatformStore } from "@/store/platform-store";

export function CTA() {
  const openChat = usePlatformStore((s) => s.openChat);
  return (
    <section className="section-surface relative overflow-hidden">
      <AnimatedBlobs />
      <FloatingParticles />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card relative overflow-hidden rounded-3xl border-emerald-500/25 bg-gradient-to-br from-emerald-500/10 via-card/95 to-cyan-500/10 p-8 text-center sm:p-12 md:p-16 dark:via-slate-900/80"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.15),transparent_70%)]" />

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -right-20 -top-20 h-40 w-40 rounded-full border border-emerald-500/10"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-16 -left-16 h-32 w-32 rounded-full border border-cyan-500/10"
          />

          <div className="relative">
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="badge-accent mb-6 px-4 py-2 text-sm"
            >
              <Sparkles className="h-4 w-4" />
              Limited Time — Free Pro Plan for 30 Days
            </motion.span>

            <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Start Selling Smarter{" "}
              <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                With AI
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Join the AI travel revolution. Build itineraries in seconds, automate your CRM,
              and grow your business 3x faster.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button variant="glow" size="lg" asChild>
                <Link href="/pricing">
                  Register Free
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <Link href="#contact">
                  <Calendar className="h-4 w-4" />
                  Book Demo
                </Link>
              </Button>
              <Button variant="outline" size="lg" onClick={openChat}>
                <Bot className="h-4 w-4" />
                Talk To AI Assistant
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
