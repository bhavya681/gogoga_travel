"use client";

import { Navbar } from "@/features/navigation/Navbar";
import { AuthModal } from "@/features/auth/AuthModal";

export function RegisterShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="pt-16">{children}</main>
      <AuthModal />
    </>
  );
}
