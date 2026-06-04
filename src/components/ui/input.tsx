import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  labelVariant?: "floating" | "stacked";
  inputSize?: "default" | "compact";
  valid?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      label,
      error,
      hint,
      id,
      labelVariant = "floating",
      inputSize = "default",
      valid,
      ...props
    },
    ref
  ) => {
    const inputId = id || label?.toLowerCase().replace(/\s/g, "-");
    const isStacked = labelVariant === "stacked";
    const isCompact = inputSize === "compact";

    return (
      <div className="group relative w-full">
        {label && isStacked && (
          <label
            htmlFor={inputId}
            className="mb-1.5 block text-xs font-medium text-foreground"
          >
            {label}
          </label>
        )}
        {label && !isStacked && (
          <label
            htmlFor={inputId}
            className={cn(
              "pointer-events-none absolute left-4 z-[1] text-sm font-medium transition-all duration-200",
              isCompact ? "top-3" : "top-4",
              "text-foreground/60",
              "group-focus-within:top-1.5 group-focus-within:text-[10px] group-focus-within:font-semibold group-focus-within:text-emerald-700 dark:group-focus-within:text-emerald-400",
              "peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-semibold",
              "peer-[:not(:placeholder-shown)]:text-foreground/80"
            )}
          >
            {label}
          </label>
        )}
        <input
          type={type}
          id={inputId}
          className={cn(
            "peer w-full rounded-lg border border-border bg-secondary/30 text-foreground transition-all duration-200",
            "text-sm shadow-[inset_0_1px_2px_rgba(15,23,42,0.03)] placeholder:text-transparent dark:bg-secondary/20 dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.15)]",
            "hover:border-emerald-500/30 hover:bg-card",
            "focus:border-emerald-500/55 focus:bg-card focus:outline-none focus:ring-2 focus:ring-emerald-500/12",
            valid && !error && "border-emerald-500/40 pr-10",
            isStacked
              ? isCompact
                ? "h-10 px-3 py-2"
                : "h-11 px-3.5 py-2.5"
              : isCompact
                ? "h-11 px-3.5 pb-1.5 pt-5"
                : "h-[52px] px-4 pb-2.5 pt-6",
            error &&
              "border-red-500/60 focus:border-red-500/60 focus:ring-red-500/12",
            className
          )}
          placeholder={isStacked ? undefined : label || " "}
          ref={ref}
          {...props}
        />
        {valid && !error && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-emerald-600 dark:text-emerald-400">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
              <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        )}
        {hint && !error && (
          <p className="mt-1.5 text-xs text-muted-foreground">{hint}</p>
        )}
        {error && (
          <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input };
