"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Bot, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePlatformStore } from "@/store/platform-store";
import { useRegisterNav } from "@/hooks/useRegisterNav";
import { useScrolled } from "@/hooks/useAnimations";

export function MobileStickyCTA() {
  const scrolled = useScrolled(400);
  const openChat = usePlatformStore((s) => s.openChat);
  const goRegister = useRegisterNav();

  return (
    <AnimatePresence>
      {scrolled && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-card/95 p-3 backdrop-blur-xl md:hidden"
        >
          <div className="flex items-center gap-2">
            <Button variant="glow" size="sm" className="flex-1" onClick={goRegister}>
              <Sparkles className="h-3.5 w-3.5" />
              Start Free
            </Button>
            <Button variant="secondary" size="sm" onClick={openChat}>
              <Bot className="h-3.5 w-3.5" />
              AI Chat
            </Button>
            <Button variant="outline" size="sm" onClick={goRegister}>
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
