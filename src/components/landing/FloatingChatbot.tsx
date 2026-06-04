"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  X,
  Send,
  Mic,
  Sparkles,
  MapPin,
  FileText,
  MessageCircle,
  Hotel,
  Headphones,
  Minimize2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePlatformStore } from "@/store/platform-store";
import { cn } from "@/lib/utils";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const quickActions = [
  { label: "Plan My Trip", icon: MapPin },
  { label: "Generate Itinerary", icon: FileText },
  { label: "AI Pricing Help", icon: Sparkles },
  { label: "CRM Support", icon: Headphones },
  { label: "WhatsApp Support", icon: MessageCircle },
  { label: "Hotel Suggestions", icon: Hotel },
];

const botResponses: Record<string, string> = {
  default:
    "I can help you plan trips, generate itineraries, explain CRM features, or assist with onboarding. What would you like to explore?",
  "Plan My Trip":
    "Great! Tell me your destination, travel dates, and budget. I'll suggest the best AI-optimized packages for your clients.",
  "Generate Itinerary":
    "I can build a complete day-by-day itinerary with hotels, activities, and transport. Which destination should I start with?",
  "AI Pricing Help":
    "Our AI aggregates live hotel and flight rates with markup controls. Would you like a demo of real-time pricing for a specific route?",
  "CRM Support":
    "GoGaga CRM includes lead scoring, pipeline automation, and WhatsApp follow-ups. What CRM feature can I explain?",
  "WhatsApp Support":
    "Connect WhatsApp Business to auto-send proposals, collect payments, and nurture leads. Setup takes under 5 minutes!",
  "Hotel Suggestions":
    "Share destination and budget tier (3★/4★/5★). I'll recommend hotels with live pricing and AI confidence scores.",
};

export function FloatingChatbot() {
  const chatOpen = usePlatformStore((s) => s.chatOpen);
  const toggleChat = usePlatformStore((s) => s.toggleChat);
  const closeChat = usePlatformStore((s) => s.closeChat);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi 👋\nI'm your AI travel assistant.\nHow can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [listening, setListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    setMessages((prev) => [...prev, { role: "user", content: text }]);
    setInput("");
    setThinking(true);

    const response =
      botResponses[text] ||
      botResponses.default;

    setTimeout(() => {
      setThinking(false);
      setMessages((prev) => [...prev, { role: "assistant", content: response }]);
    }, 1200 + Math.random() * 800);
  };

  return (
    <>
      {/* Floating Button */}
      <AnimatePresence>
        {!chatOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleChat}
            className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 shadow-glow-lg"
            aria-label="Open AI assistant"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full bg-emerald-400/30 blur-md"
            />
            <Bot className="relative h-6 w-6 text-white" />
            <span className="absolute -right-0.5 -top-0.5 flex h-3.5 w-3.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-emerald-400 border-2 border-slate-900" />
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-6 right-6 z-50 flex w-[calc(100vw-3rem)] max-w-md flex-col overflow-hidden rounded-2xl border border-emerald-500/30 bg-slate-900/95 shadow-glow-lg backdrop-blur-2xl sm:w-[400px]"
            style={{ height: "min(600px, calc(100vh - 3rem))" }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 px-4 py-3">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500"
                >
                  <Bot className="h-5 w-5 text-white" />
                </motion.div>
                <div>
                  <p className="text-sm font-semibold text-foreground">GoGaga AI</p>
                  <p className="flex items-center gap-1.5 text-[10px] text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Online • 24/7
                  </p>
                </div>
              </div>
              <div className="flex gap-1">
                <button
                  onClick={closeChat}
                  className="rounded-lg p-2 text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  aria-label="Minimize chat"
                >
                  <Minimize2 className="h-4 w-4" />
                </button>
                <button
                  onClick={closeChat}
                  className="rounded-lg p-2 text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  aria-label="Close chat"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn("flex", msg.role === "user" ? "justify-end" : "justify-start")}
                >
                  <div
                    className={cn(
                      "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm whitespace-pre-line",
                      msg.role === "user"
                        ? "bg-emerald-500/20 text-foreground border border-emerald-500/30"
                        : "bg-secondary/50 text-slate-200 border border-border"
                    )}
                  >
                    {msg.role === "assistant" && (
                      <div className="mb-1 flex items-center gap-1">
                        <Sparkles className="h-3 w-3 text-emerald-400" />
                        <span className="text-[10px] text-emerald-400">AI Assistant</span>
                      </div>
                    )}
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {thinking && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20">
                    <Bot className="h-4 w-4 text-emerald-400" />
                  </div>
                  <div className="flex items-center gap-1 rounded-2xl border border-border bg-secondary/50 px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.12 }}
                        className="h-2 w-2 rounded-full bg-emerald-400"
                      />
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Voice waveform */}
              <div className="flex items-center justify-center gap-0.5 py-1 opacity-40">
                {Array.from({ length: 16 }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [3, 8 + Math.random() * 12, 3] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.04 }}
                    className="w-0.5 rounded-full bg-emerald-400/60"
                  />
                ))}
              </div>

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            <div className="border-t border-border px-3 py-2">
              <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-none">
                {quickActions.map((action) => (
                  <button
                    key={action.label}
                    onClick={() => sendMessage(action.label)}
                    className="flex shrink-0 items-center gap-1 rounded-full border border-border bg-secondary/50 px-2.5 py-1 text-[10px] text-muted-foreground hover:border-emerald-500/30 hover:text-emerald-400 transition-colors"
                  >
                    <action.icon className="h-3 w-3" />
                    {action.label}
                  </button>
                ))}
              </div>

              {/* Input */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setListening(!listening)}
                  className={cn(
                    "rounded-xl p-2.5 transition-colors",
                    listening
                      ? "bg-emerald-500/20 text-emerald-400"
                      : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  )}
                  aria-label="Voice input"
                >
                  <Mic className="h-4 w-4" />
                </button>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                  placeholder="Ask anything about travel..."
                  className="flex-1 rounded-xl border border-border bg-secondary/50 px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-emerald-500/30 focus:outline-none"
                />
                <Button
                  variant="glow"
                  size="icon"
                  onClick={() => sendMessage(input)}
                  className="shrink-0 h-10 w-10"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
