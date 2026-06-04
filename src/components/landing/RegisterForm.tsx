"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { Button } from "@/components/ui/button";

/** Homepage CTA — full registration at /register */
export function RegisterForm() {
  return (
    <section id="register" className="section-surface section-muted relative">
      <div className="relative mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <SectionHeader
          badge="Get Started"
          title="Ready to launch your"
          highlight="AI travel business?"
          description="Join 3,000+ agents. Free trial — no credit card."
        />
        <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <Button variant="glow" size="lg" asChild className="magnetic-hover">
            <Link href="/register">
              <Sparkles className="h-4 w-4" />
              Create Free Account
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
