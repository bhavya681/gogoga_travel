"use client";

import { PageShell } from "@/components/landing/LandingShell";
import { FeaturesGrid } from "@/components/landing/FeaturesGrid";
import { AdvancedAIModules } from "@/components/landing/AdvancedAIModules";
import { CTA } from "@/components/landing/CTA";

export default function FeaturesPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-foreground">
          Platform <span className="text-gradient">Features</span>
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Everything you need to run a modern AI-powered travel business — from itinerary building to CRM automation.
        </p>
      </section>
      <FeaturesGrid />
      <AdvancedAIModules />
      <CTA />
    </PageShell>
  );
}
