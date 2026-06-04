"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { usePlatformStore } from "@/store/platform-store";
import { useRegisterNav } from "@/hooks/useRegisterNav";
import { navDropdowns, navLinks } from "@/constants/nav-links";
import { cn } from "@/lib/utils";

export function MobileDrawer() {
  const { mobileMenuOpen, setMobileMenuOpen, openLogin } = usePlatformStore();
  const goRegister = useRegisterNav();
  const [expanded, setExpanded] = useState<string | null>(null);

  const close = () => setMobileMenuOpen(false);

  return (
    <AnimatePresence>
      {mobileMenuOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-sm lg:hidden"
            onClick={close}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 360 }}
            className="fixed inset-y-0 right-0 z-[95] flex w-full max-w-sm flex-col border-l border-border bg-card/98 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500">
                  <Sparkles className="h-4 w-4 text-white" />
                </div>
                <span className="font-semibold text-foreground">GoGaga</span>
              </div>
              <button type="button" onClick={close} className="rounded-lg p-2 text-muted-foreground hover:bg-secondary/50">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-4">
              {navDropdowns.map((menu) => (
                <div key={menu.id} className="mb-1">
                  <button
                    type="button"
                    onClick={() => setExpanded(expanded === menu.id ? null : menu.id)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-secondary/50"
                  >
                    {menu.label}
                    <ChevronDown className={cn("h-4 w-4 text-muted-foreground transition-transform duration-200", expanded === menu.id && "rotate-180")} />
                  </button>
                  <AnimatePresence>
                    {expanded === menu.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-0.5 pb-2 pl-2">
                          {menu.items.map((item) => (
                            <Link
                              key={item.label}
                              href={item.href}
                              onClick={close}
                              className="block rounded-lg px-3 py-2.5 hover:bg-secondary/50"
                            >
                              <p className="text-sm font-medium text-foreground">{item.label}</p>
                              <p className="text-xs text-muted-foreground">{item.description}</p>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground hover:bg-secondary/50"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="space-y-3 border-t border-border p-4">
              <div className="flex items-center justify-between px-1">
                <span className="text-sm text-muted-foreground">Theme</span>
                <ThemeToggle />
              </div>
              <Button variant="secondary" className="w-full" onClick={() => { close(); openLogin(); }}>
                Sign In
              </Button>
              <Button className="w-full" onClick={() => { close(); goRegister(); }}>
                Get Started
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
