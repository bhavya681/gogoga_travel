"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { NavDropdown } from "@/constants/nav-links";
import { IconContainer } from "@/components/shared/IconContainer";
import { cn } from "@/lib/utils";

interface NavDropdownMenuProps {
  config: NavDropdown;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

export function NavDropdownMenu({ config, isOpen, onOpen, onClose }: NavDropdownMenuProps) {
  const isWide = config.items.length > 4;

  return (
    <div className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <button
        type="button"
        className={cn(
          "flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
          isOpen
            ? "bg-secondary/80 text-foreground"
            : "text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
        )}
        aria-expanded={isOpen}
      >
        {config.label}
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 text-muted-foreground transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-2"
          >
            <div
              className={cn(
                "overflow-hidden rounded-xl border border-border bg-card/95 p-2 shadow-elevated backdrop-blur-xl",
                isWide ? "w-[520px]" : "w-[320px]"
              )}
            >
              <div className={cn("grid gap-0.5", isWide && "grid-cols-2")}>
                {config.items.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group flex gap-3 rounded-lg p-3 transition-colors hover:bg-secondary/60"
                  >
                    <IconContainer size="sm" gradient className="[&_svg]:h-4 [&_svg]:w-4">
                      <item.icon />
                    </IconContainer>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                        {item.label}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface NavLinkProps {
  href: string;
  label: string;
}

export function NavLinkItem({ href, label }: NavLinkProps) {
  return (
    <Link
      href={href}
      className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary/80 hover:text-foreground"
    >
      {label}
    </Link>
  );
}
