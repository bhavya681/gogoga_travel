import { LandingShell } from "@/components/landing/LandingShell";
import { Hero } from "@/components/landing/Hero";
import { WhyGoGaga } from "@/components/landing/WhyGoGaga";
import { AIBusinessOS } from "@/components/landing/AIBusinessOS";
import { FeaturesGrid } from "@/components/landing/FeaturesGrid";
import { LivePackageCards } from "@/components/landing/LivePackageCards";
import { SmartPackageEngine } from "@/components/landing/SmartPackageEngine";
import { AISmartRecommendation } from "@/components/landing/AISmartRecommendation";
import { AIWorkflow } from "@/components/landing/AIWorkflow";
import { StartFreeFlow } from "@/components/landing/StartFreeFlow";
import { VoiceAssistant } from "@/components/landing/VoiceAssistant";
import { WhatsAppAutomation } from "@/components/landing/WhatsAppAutomation";
import { AIChatbot } from "@/components/landing/AIChatbot";
import { CRMDashboard } from "@/components/landing/CRMDashboard";
import { AIAnalytics } from "@/components/landing/AIAnalytics";
import { AIMarketingTools } from "@/components/landing/AIMarketingTools";
import { UseCases } from "@/components/landing/UseCases";
import { AdvancedAIModules } from "@/components/landing/AdvancedAIModules";
import { TrustSocialProof } from "@/components/landing/TrustSocialProof";
import { Testimonials } from "@/components/landing/Testimonials";
import { BlogSection } from "@/components/landing/BlogSection";
import { RegisterForm } from "@/components/landing/RegisterForm";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";
import { JsonLd } from "@/components/shared/JsonLd";
import { softwareApplicationSchema, localBusinessSchema, faqSchema } from "@/lib/seo";

const homeFaqs = [
  { question: "What is GoGaga Holidays?", answer: "GoGaga Holidays is India's leading AI-powered B2B white-label travel portal for travel agents, startups, and franchise owners." },
  { question: "Do I need to handle travel operations?", answer: "No. GoGaga handles fulfillment, bookings, and supplier management. You focus on sales and client relationships." },
  { question: "Is there a free trial?", answer: "Yes. Start with a free trial including 10 AI itineraries per month, basic CRM, and WhatsApp integration." },
  { question: "Can I use my own branding?", answer: "Yes. GoGaga offers full white-label branding with your logo, colors, and domain on all proposals and client communications." },
];

export default function Home() {
  return (
    <LandingShell showStickyCTA>
      <JsonLd data={[softwareApplicationSchema(), localBusinessSchema(), faqSchema(homeFaqs)]} />
      <main className="relative min-h-screen overflow-x-hidden">
        <Hero />
        <WhyGoGaga />
        <AIBusinessOS />
        <FeaturesGrid />
        <LivePackageCards />
        <SmartPackageEngine />
        <AISmartRecommendation />
        <AIWorkflow />
        <StartFreeFlow />
        <VoiceAssistant />
        <WhatsAppAutomation />
        <AIChatbot />
        <CRMDashboard />
        <AIAnalytics />
        <AIMarketingTools />
        <UseCases />
        <AdvancedAIModules />
        <TrustSocialProof />
        <Testimonials />
        <BlogSection />
        <RegisterForm />
        <CTA />
        <Footer />
      </main>
    </LandingShell>
  );
}
