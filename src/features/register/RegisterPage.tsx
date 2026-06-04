"use client";

import { RegisterBackground } from "./RegisterBackground";
import { RegisterHero } from "./RegisterHero";
import { RegisterFormSection } from "./RegisterFormSection";
import { RegisterAIAssistant } from "./RegisterAIAssistant";
import { RegisterFeatures } from "./RegisterFeatures";
import { RegisterHowItWorks } from "./RegisterHowItWorks";
import { RegisterSocialProof } from "./RegisterSocialProof";
import { RegisterMobileCTA } from "./RegisterMobileCTA";

export default function RegisterPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <RegisterBackground />
      <div className="relative">
        <RegisterHero />
        <RegisterFormSection />
        <RegisterAIAssistant />
        <RegisterFeatures />
        <RegisterHowItWorks />
        <RegisterSocialProof />
      </div>
      <RegisterMobileCTA />
      <div className="h-20 lg:hidden" />
    </div>
  );
}
