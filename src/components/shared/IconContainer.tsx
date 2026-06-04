"use client";

import { cn } from "@/lib/utils";

interface IconContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
  gradient?: boolean;
}

const sizes = { sm: "h-9 w-9", md: "h-10 w-10", lg: "h-12 w-12" };

export function IconContainer({ children, className, size = "md", gradient }: IconContainerProps) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-xl border border-border bg-muted text-emerald-700 dark:text-emerald-400",
        sizes[size],
        gradient && "border-emerald-500/20 bg-gradient-to-br from-emerald-500/15 to-cyan-500/10",
        className
      )}
    >
      {children}
    </div>
  );
}
