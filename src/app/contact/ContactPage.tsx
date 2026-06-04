"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MessageCircle, MapPin, Send, Loader2 } from "lucide-react";
import { PageShell } from "@/components/landing/LandingShell";
import { GlassCard } from "@/components/shared/GlassCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
  };

  return (
    <PageShell>
      <section id="contact" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-foreground">
          Get in <span className="text-gradient">Touch</span>
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">Book a demo, ask questions, or explore partnership opportunities.</p>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <div className="space-y-4">
            {[
              { icon: Mail, label: "Email", value: "support@gogaga.in" },
              { icon: MessageCircle, label: "WhatsApp", value: "+91 98765 43210" },
              { icon: MapPin, label: "Office", value: "Mumbai, Maharashtra, India" },
            ].map((item) => (
              <GlassCard key={item.label} className="flex items-center gap-4 p-4">
                <item.icon className="h-5 w-5 text-emerald-400" />
                <div>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="text-sm text-foreground">{item.value}</p>
                </div>
              </GlassCard>
            ))}
          </div>

          <GlassCard className="lg:col-span-2 p-6 sm:p-8" glow>
            {sent ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-12 text-center">
                <p className="text-xl font-semibold text-emerald-400">Message sent!</p>
                <p className="mt-2 text-muted-foreground">We&apos;ll get back to you within 24 hours.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="Name" required />
                  <Input label="Email" type="email" required />
                </div>
                <Input label="Agency Name" />
                <Input label="Phone" type="tel" />
                <div>
                  <label className="mb-2 block text-xs text-muted-foreground">Message</label>
                  <textarea className="w-full rounded-xl border border-border bg-secondary/50 px-4 py-3 text-sm text-foreground focus:border-emerald-500/50 focus:outline-none" rows={4} required />
                </div>
                <Button type="submit" variant="glow" disabled={loading}>
                  {loading ? <><Loader2 className="h-4 w-4 animate-spin" />Sending...</> : <><Send className="h-4 w-4" />Send Message</>}
                </Button>
              </form>
            )}
          </GlassCard>
        </div>
      </section>
    </PageShell>
  );
}
