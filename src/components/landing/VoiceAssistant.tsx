"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic,
  Bot,
  Hotel,
  Plane,
  MapPin,
  Sparkles,
  Volume2,
  Package,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { Button } from "@/components/ui/button";
import { usePlatformStore } from "@/store/platform-store";

const voiceQuery = "Plan Thailand trip under 1 lakh";

const aiResults = [
  { icon: MapPin, label: "Destinations", value: "Bangkok + Phuket + Phi Phi" },
  { icon: Hotel, label: "Hotels", value: "4★ Centara + Novotel" },
  { icon: Plane, label: "Flights", value: "₹18,400 round trip" },
  { icon: Package, label: "Package", value: "6N/7D @ ₹94,500/couple" },
];

export function VoiceAssistant() {
  const [listening, setListening] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [displayText, setDisplayText] = useState("");
  const openChat = usePlatformStore((s) => s.openChat);

  const startVoiceDemo = () => {
    setListening(true);
    setShowResults(false);
    setDisplayText("");

    let i = 0;
    const typeInterval = setInterval(() => {
      if (i < voiceQuery.length) {
        setDisplayText(voiceQuery.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typeInterval);
        setListening(false);
        setProcessing(true);
        setTimeout(() => {
          setProcessing(false);
          setShowResults(true);
        }, 2000);
      }
    }, 60);
  };

  useEffect(() => {
    const timer = setTimeout(startVoiceDemo, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="voice-assistant" className="section-surface relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="AI Voice Assistant"
          title="Talk to Your"
          highlight="Travel Copilot"
          description="Speak naturally — AI understands context, budget, and preferences to build complete packages instantly."
        />

        <div className="mx-auto max-w-3xl">
          <GlassCard className="p-8 sm:p-12 text-center" glow>
            {/* Voice Orb */}
            <div className="relative mx-auto mb-8 flex h-32 w-32 items-center justify-center">
              <motion.div
                animate={
                  listening || processing
                    ? { scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }
                    : { scale: 1, opacity: 0.2 }
                }
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-emerald-500/30 blur-xl"
              />
              <motion.div
                animate={
                  listening
                    ? { boxShadow: ["0 0 0 0 rgba(16,185,129,0.4)", "0 0 0 20px rgba(16,185,129,0)"] }
                    : {}
                }
                transition={{ duration: 1, repeat: Infinity }}
                className="relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500"
              >
                {listening ? (
                  <Mic className="h-10 w-10 text-white" />
                ) : processing ? (
                  <Bot className="h-10 w-10 text-white animate-pulse" />
                ) : (
                  <Volume2 className="h-10 w-10 text-white" />
                )}
              </motion.div>
            </div>

            {/* Waveform */}
            <div className="mb-6 flex items-center justify-center gap-1 h-12">
              {Array.from({ length: 32 }).map((_, i) => (
                <motion.div
                  key={i}
                  animate={{
                    height: listening || processing
                      ? [4, 8 + Math.random() * 32, 4]
                      : 4,
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    delay: i * 0.03,
                  }}
                  className="w-1 rounded-full bg-gradient-to-t from-emerald-500 to-cyan-400"
                />
              ))}
            </div>

            {/* Transcript */}
            <div className="mb-6 min-h-[3rem]">
              <AnimatePresence mode="wait">
                {displayText && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-lg text-foreground"
                  >
                    &quot;{displayText}
                    {listening && <span className="animate-pulse text-emerald-400">|</span>}
                    {!listening && displayText && '&quot;'}
                  </motion.p>
                )}
                {processing && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center justify-center gap-2 text-emerald-400"
                  >
                    <Sparkles className="h-4 w-4 animate-spin" />
                    AI is building your package...
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Results */}
            <AnimatePresence>
              {showResults && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4"
                >
                  {aiResults.map((result, i) => (
                    <motion.div
                      key={result.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="rounded-xl border border-border bg-secondary/50 p-3"
                    >
                      <result.icon className="mx-auto mb-2 h-5 w-5 text-emerald-400" />
                      <p className="text-[10px] text-muted-foreground">{result.label}</p>
                      <p className="mt-1 text-xs font-medium text-foreground">{result.value}</p>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button variant="glow" size="lg" onClick={startVoiceDemo}>
                <Mic className="h-4 w-4" />
                Talk to AI
              </Button>
              <Button variant="secondary" size="lg" onClick={openChat}>
                <Bot className="h-4 w-4" />
                Open Chat Assistant
              </Button>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
