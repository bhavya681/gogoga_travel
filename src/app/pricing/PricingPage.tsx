"use client";

import { PageShell } from "@/components/landing/LandingShell";
import { RegisterForm } from "@/components/landing/RegisterForm";
import { CTA } from "@/components/landing/CTA";

export default function PricingPage() {
  return (
    <PageShell>
      <section id="pricing" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-foreground">
          Start <span className="text-gradient">Free Today</span>
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          No credit card required. Free plan includes 10 AI itineraries/month, basic CRM, and WhatsApp integration.
        </p>
      </section>
      <RegisterForm />
      <CTA />
    </PageShell>
  );
}
