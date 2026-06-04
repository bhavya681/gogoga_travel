"use client";

import { PageShell } from "@/components/landing/LandingShell";
import { SmartPackageEngine } from "@/components/landing/SmartPackageEngine";
import { AIWorkflow } from "@/components/landing/AIWorkflow";
import { CTA } from "@/components/landing/CTA";

export default function HowItWorksPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-foreground">
          How It <span className="text-gradient">Works</span>
        </h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          From trip query to branded proposal — see how GoGaga AI automates every step of travel planning.
        </p>
      </section>
      <SmartPackageEngine />
      <AIWorkflow />
      <CTA />
    </PageShell>
  );
}
