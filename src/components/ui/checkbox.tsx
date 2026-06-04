import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: React.ReactNode;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, id, ...props }, ref) => (
    <label htmlFor={id || "cb"} className={cn("flex cursor-pointer items-start gap-3 text-sm text-muted-foreground", className)}>
      <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
        <input type="checkbox" id={id || "cb"} ref={ref} className="peer sr-only" {...props} />
        <span className="absolute inset-0 rounded-md border border-border bg-card transition-all peer-checked:border-emerald-500 peer-checked:bg-emerald-500 peer-focus-visible:ring-2 peer-focus-visible:ring-emerald-500/20" />
        <Check className="relative h-3 w-3 text-white opacity-0 peer-checked:opacity-100" />
      </span>
      <span className="leading-relaxed">{label}</span>
    </label>
  )
);
Checkbox.displayName = "Checkbox";
export { Checkbox };
