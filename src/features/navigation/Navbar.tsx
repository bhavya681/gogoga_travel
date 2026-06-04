"use client";

import { useState } from "react";
import Link from "next/link";
import { useRegisterNav } from "@/hooks/useRegisterNav";
import { Sparkles, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrolled } from "@/hooks/useAnimations";
import { usePlatformStore } from "@/store/platform-store";
import { navDropdowns, navLinks } from "@/constants/nav-links";
import { NavDropdownMenu, NavLinkItem } from "./NavDropdown";
import { ThemeToggle } from "./ThemeToggle";
import { MobileDrawer } from "./MobileDrawer";
import { cn } from "@/lib/utils";

export function Navbar() {
  const scrolled = useScrolled(12);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { openLogin, toggleMobileMenu } = usePlatformStore();
  const goRegister = useRegisterNav();

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled ? "nav-glass shadow-sm" : "bg-transparent"
        )}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-600 to-cyan-500 shadow-sm">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-foreground">GoGaga</span>
              <span className="badge-accent hidden py-0.5 sm:inline-flex">
                AI Powered
              </span>
            </div>
          </Link>

          <div
            className="hidden items-center gap-0.5 lg:flex"
            onMouseLeave={() => setOpenDropdown(null)}
          >
            {navDropdowns.map((dropdown) => (
              <NavDropdownMenu
                key={dropdown.id}
                config={dropdown}
                isOpen={openDropdown === dropdown.id}
                onOpen={() => setOpenDropdown(dropdown.id)}
                onClose={() => setOpenDropdown(null)}
              />
            ))}
            {navLinks.map((link) => (
              <NavLinkItem key={link.href} href={link.href} label={link.label} />
            ))}
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openLogin()}
            >
              Sign In
            </Button>
            <Button variant="default" size="sm" onClick={goRegister}>
              Get Started
            </Button>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary/80 hover:text-foreground lg:hidden"
            onClick={toggleMobileMenu}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5 stroke-[2]" />
          </button>
        </nav>
      </header>

      <MobileDrawer />
    </>
  );
}
