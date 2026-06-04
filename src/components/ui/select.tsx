import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
  inputSize?: "default" | "compact";
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, options, id, inputSize = "compact", ...props }, ref) => {
    const selectId = id || label?.toLowerCase().replace(/\s/g, "-");
    return (
      <div className="relative w-full">
        {label && (
          <label htmlFor={selectId} className="mb-1.5 block text-xs font-medium text-foreground">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            id={selectId}
            ref={ref}
            className={cn(
              inputSize === "compact" ? "h-10" : "h-11",
              "w-full appearance-none rounded-lg border border-border bg-secondary/30 px-3.5 pr-9 text-sm text-foreground transition-all",
              "hover:border-emerald-500/30 focus:border-emerald-500/55 focus:outline-none focus:ring-2 focus:ring-emerald-500/12",
              error && "border-red-500/60",
              className
            )}
            {...props}
          >
            {options.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        </div>
        {error && <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">{error}</p>}
      </div>
    );
  }
);
Select.displayName = "Select";
export { Select };
