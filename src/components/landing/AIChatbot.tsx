"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Mic,
  MessageCircle,
  Sparkles,
  Hotel,
  MapPin,
  Plane,
  Clock,
  Send,
  Volume2,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { Button } from "@/components/ui/button";

interface Message {
  role: "user" | "assistant";
  content: string;
  typing?: boolean;
}

const conversation: Message[] = [
  { role: "user", content: "I want a Thailand trip from Mumbai" },
  {
    role: "assistant",
    content: "Great choice! Let me help you plan the perfect Thailand getaway. I'll need a few details:",
  },
  {
    role: "assistant",
    content: "• What's your budget per person?\n• Preferred travel dates?\n• Hotel type (3★ / 4★ / 5★)?\n• Honeymoon or family trip?\n• Adventure or relaxation?\n• Preferred city — Bangkok, Phuket, or both?",
  },
  {
    role: "user",
    content: "₹60,000 per person, December, 4★ hotel, honeymoon, mix of both cities",
  },
  {
    role: "assistant",
    content: "Perfect! Generating your personalized Thailand honeymoon package...",
  },
];

const aiResults = [
  { icon: Hotel, label: "Hotels", value: "4★ Centara + Novotel", color: "text-emerald-400" },
  { icon: MapPin, label: "Nearby", value: "Phi Phi Islands day trip", color: "text-cyan-400" },
  { icon: Plane, label: "Flights", value: "₹18,400 round trip", color: "text-emerald-400" },
  { icon: Clock, label: "Timeline", value: "6N/7D optimized route", color: "text-cyan-400" },
];

export function AIChatbot() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    if (currentIndex >= conversation.length) {
      setTimeout(() => setShowResults(true), 1000);
      return;
    }

    const msg = conversation[currentIndex];
    const delay = msg.role === "assistant" ? 1500 : 800;

    if (msg.role === "assistant") {
      setIsThinking(true);
      const thinkTimer = setTimeout(() => {
        setIsThinking(false);
        setMessages((prev) => [...prev, msg]);
        setCurrentIndex((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(thinkTimer);
    }

    const timer = setTimeout(() => {
      setMessages((prev) => [...prev, msg]);
      setCurrentIndex((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  return (
    <section id="ai-chatbot" className="section-surface section-muted relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 via-transparent to-emerald-500/5" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="24/7 AI Assistant"
          title="Your AI Travel"
          highlight="Copilot"
          description="Conversational AI that understands travel context, asks smart questions, and generates complete packages."
        />

        <div className="grid gap-8 lg:grid-cols-5">
          {/* Chat Interface */}
          <div className="lg:col-span-3">
            <GlassCard className="overflow-hidden" glow>
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border p-4">
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500"
                  >
                    <Bot className="h-5 w-5 text-white" />
                    <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-slate-900 bg-emerald-400" />
                  </motion.div>
                  <div>
                    <p className="font-medium text-foreground">GoGaga AI Assistant</p>
                    <p className="text-xs text-emerald-400">Online • 24/7 Support</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Mic className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Volume2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <div className="h-[400px] space-y-4 overflow-y-auto p-4">
                <AnimatePresence>
                  {messages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                          msg.role === "user"
                            ? "bg-emerald-500/20 text-foreground border border-emerald-500/30"
                            : "bg-secondary/50 text-slate-200 border border-border"
                        }`}
                      >
                        {msg.role === "assistant" && (
                          <div className="mb-1 flex items-center gap-1.5">
                            <Sparkles className="h-3 w-3 text-emerald-400" />
                            <span className="text-[10px] text-emerald-400">AI Assistant</span>
                          </div>
                        )}
                        <p className="whitespace-pre-line">{msg.content}</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {isThinking && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-2"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20">
                      <Bot className="h-4 w-4 text-emerald-400" />
                    </div>
                    <div className="flex gap-1 rounded-2xl border border-border bg-secondary/50 px-4 py-3">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ y: [0, -5, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                          className="h-2 w-2 rounded-full bg-emerald-400"
                        />
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Voice waveform */}
                <div className="flex items-center justify-center gap-1 py-2">
                  {Array.from({ length: 20 }).map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ height: [4, Math.random() * 20 + 8, 4] }}
                      transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        delay: i * 0.05,
                      }}
                      className="w-1 rounded-full bg-emerald-500/40"
                    />
                  ))}
                </div>
              </div>

              {/* Input */}
              <div className="border-t border-border p-4">
                <div className="flex items-center gap-2 rounded-xl border border-border bg-secondary/50 px-4 py-3">
                  <input
                    type="text"
                    placeholder="Ask about any destination..."
                    className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                    readOnly
                  />
                  <Button variant="ghost" size="icon" className="shrink-0">
                    <Send className="h-4 w-4 text-emerald-400" />
                  </Button>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Side Panel */}
          <div className="space-y-4 lg:col-span-2">
            <AnimatePresence>
              {showResults && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-4"
                >
                  <GlassCard className="p-4" glow>
                    <p className="mb-3 text-xs font-medium text-emerald-400">AI Generated Results</p>
                    <div className="grid grid-cols-2 gap-3">
                      {aiResults.map((result) => (
                        <div
                          key={result.label}
                          className="rounded-xl border border-border bg-secondary/50 p-3"
                        >
                          <result.icon className={`mb-2 h-4 w-4 ${result.color}`} />
                          <p className="text-[10px] text-muted-foreground">{result.label}</p>
                          <p className="text-xs font-medium text-foreground">{result.value}</p>
                        </div>
                      ))}
                    </div>
                  </GlassCard>

                  <GlassCard className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-500/20">
                        <MessageCircle className="h-5 w-5 text-green-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">WhatsApp Integration</p>
                        <p className="text-xs text-muted-foreground">Send proposal directly to client</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="mt-3 w-full">
                      Send via WhatsApp
                    </Button>
                  </GlassCard>

                  <GlassCard className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground">AI Confidence</p>
                        <p className="text-xs text-muted-foreground">Package match score</p>
                      </div>
                      <div className="text-2xl font-bold text-emerald-400">97%</div>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-secondary/60">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "97%" }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500"
                      />
                    </div>
                  </GlassCard>
                </motion.div>
              )}
            </AnimatePresence>

            {!showResults && (
              <GlassCard className="p-6">
                <p className="text-sm text-muted-foreground">
                  Watch the AI assistant gather requirements and generate a complete travel package in real-time...
                </p>
              </GlassCard>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
