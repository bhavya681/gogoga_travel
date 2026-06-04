"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bot, Send, Sparkles } from "lucide-react";
import { AI_QUICK_ACTIONS } from "@/constants/register-data";
import { useTypingEffect } from "@/hooks/useAnimations";
import { cn } from "@/lib/utils";

export function RegisterAIAssistant() {
  const [messages, setMessages] = useState<{ role: "user" | "bot"; text: string }[]>([
    { role: "bot", text: "Hi 👋 I'm your GoGaga onboarding assistant. I can help you set up branding, pricing, and your first AI itinerary." },
  ]);
  const [input, setInput] = useState("");
  const typed = useTypingEffect(
    ["Ready to launch your travel business?", "Ask me anything about setup..."],
    45,
    25,
    4000
  );

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [
      ...m,
      { role: "user", text },
      {
        role: "bot",
        text: "Great choice! After you register, I'll walk you through that step in under 2 minutes. Start with the form above — it's free.",
      },
    ]);
    setInput("");
  };

  return (
    <section className="relative px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-premium overflow-hidden"
        >
          <div className="border-b border-border/80 bg-gradient-to-r from-emerald-500/10 to-cyan-500/5 px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2.5, repeat: Infinity }}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 shadow-glow"
              >
                <Bot className="h-5 w-5 text-white" />
              </motion.div>
              <div>
                <p className="font-semibold text-foreground">GoGaga AI Onboarding</p>
                <p className="text-xs text-emerald-600 dark:text-emerald-400">
                  Online · {typed}
                  <span className="animate-pulse">|</span>
                </p>
              </div>
              <span className="ml-auto hidden rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 sm:inline-flex">
                <Sparkles className="mr-1 h-3 w-3" />
                AI Powered
              </span>
            </div>
          </div>

          <div className="max-h-[280px] space-y-3 overflow-y-auto p-5 sm:p-6">
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm",
                  msg.role === "bot"
                    ? "bg-secondary/60 text-foreground"
                    : "ml-auto bg-emerald-500/15 text-foreground"
                )}
              >
                {msg.text}
              </motion.div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 border-t border-border/80 px-5 py-3 sm:px-6">
            {AI_QUICK_ACTIONS.map((action) => (
              <button
                key={action}
                type="button"
                onClick={() => send(action)}
                className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-all hover:border-emerald-500/35 hover:bg-emerald-500/5 hover:shadow-sm"
              >
                {action}
              </button>
            ))}
          </div>

          <div className="flex gap-2 border-t border-border/80 p-4 sm:p-5">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send(input)}
              placeholder="Ask about setup, CRM, pricing..."
              className="flex-1 rounded-xl border border-border bg-secondary/30 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-emerald-500/50 focus:outline-none focus:ring-2 focus:ring-emerald-500/10"
            />
            <button
              type="button"
              onClick={() => send(input)}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-sm transition-transform hover:scale-105 active:scale-95"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
