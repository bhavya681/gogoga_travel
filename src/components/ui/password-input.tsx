"use client";

import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input, InputProps } from "@/components/ui/input";
import { getPasswordStrength } from "@/lib/password-strength";
import { cn } from "@/lib/utils";

interface PasswordInputProps extends Omit<InputProps, "type"> {
  showStrength?: boolean;
}

export function PasswordInput({ showStrength = false, value, className, inputSize = "compact", valid, ...props }: PasswordInputProps) {
  const [visible, setVisible] = React.useState(false);
  const password = String(value ?? "");
  const strength = getPasswordStrength(password);

  return (
    <div className="space-y-1.5">
      <div className="relative">
        <Input type={visible ? "text" : "password"} value={value} inputSize={inputSize} valid={valid} className={cn("!pr-10", className)} {...props} />
        <button type="button" onClick={() => setVisible((v) => !v)} className="absolute right-3 top-1/2 z-[2] -translate-y-1/2 text-muted-foreground hover:text-foreground" aria-label={visible ? "Hide" : "Show"}>
          {visible ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
        </button>
      </div>
      {showStrength && password.length > 0 && (
        <div className="space-y-1">
          <div className="h-1 overflow-hidden rounded-full bg-secondary">
            <div className={cn("h-full rounded-full transition-all", strength.color, strength.width)} />
          </div>
          {strength.label && <p className="text-[10px] text-muted-foreground">Strength: <span className="font-medium text-foreground">{strength.label}</span></p>}
        </div>
      )}
    </div>
  );
}
