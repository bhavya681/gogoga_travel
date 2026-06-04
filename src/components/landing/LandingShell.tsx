"use client";

import { Navbar } from "@/features/navigation/Navbar";
import { AuthModal } from "@/features/auth/AuthModal";
import { FloatingChatbot } from "@/components/landing/FloatingChatbot";
import { MobileStickyCTA } from "@/components/landing/MobileStickyCTA";
import { RealTimeActivityFeed } from "@/components/landing/RealTimeActivityFeed";
import { Footer } from "@/components/landing/Footer";

export function LandingShell({
  children,
  showStickyCTA = false,
}: {
  children: React.ReactNode;
  showStickyCTA?: boolean;
}) {
  return (
    <>
      <Navbar />
      {children}
      <AuthModal />
      <FloatingChatbot />
      <RealTimeActivityFeed />
      {showStickyCTA && <MobileStickyCTA />}
    </>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-20">{children}</main>
      <Footer />
      <AuthModal />
      <FloatingChatbot />
    </>
  );
}
