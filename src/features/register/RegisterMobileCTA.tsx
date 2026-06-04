"use client";

import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function RegisterMobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-border/80 bg-card/95 p-3 backdrop-blur-xl lg:hidden">
      <Button variant="glow" className="h-11 w-full" asChild>
        <a href="#register-form">
          <Sparkles className="h-4 w-4" />
          Start Free — Register Now
        </a>
      </Button>
    </div>
  );
}
