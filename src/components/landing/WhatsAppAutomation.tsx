"use client";

import { motion } from "framer-motion";
import {
  MessageCircle,
  Send,
  Bell,
  FileText,
  Mic,
  Bot,
  CheckCheck,
  Clock,
} from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const automationFeatures = [
  { icon: Bot, label: "AI Auto Replies", desc: "Instant responses to client queries" },
  { icon: Send, label: "Proposal Sending", desc: "Branded PDFs via WhatsApp" },
  { icon: FileText, label: "Itinerary Sharing", desc: "Interactive trip plans on WhatsApp" },
  { icon: Bell, label: "Follow-up Reminders", desc: "Smart nudges for pending leads" },
  { icon: Mic, label: "Voice AI Replies", desc: "Transcribe & respond to voice notes" },
  { icon: Clock, label: "Scheduled Campaigns", desc: "Drip sequences for lead nurturing" },
];

const chatMessages = [
  { from: "client", text: "Hi, I need a Thailand honeymoon package", time: "10:24 AM" },
  { from: "ai", text: "Hello! I'd love to help plan your Thailand honeymoon 🌴\n\nWhat's your budget per person and preferred travel dates?", time: "10:24 AM" },
  { from: "client", text: "₹60,000 per person, December 15-22", time: "10:25 AM" },
  { from: "ai", text: "Perfect! I've generated a 6N/7D Bangkok + Phuket package:\n\n✅ 4★ hotels\n✅ Flights included\n✅ Island hopping\n\n📎 Proposal sent!", time: "10:25 AM", hasAttachment: true },
];

export function WhatsAppAutomation() {
  return (
    <section id="automation" className="section-surface relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-green-500/5 via-transparent to-emerald-500/5" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="WhatsApp Automation"
          title="Automate Client"
          highlight="Communication"
          description="AI-powered WhatsApp Business integration for proposals, follow-ups, and lead nurturing."
        />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* WhatsApp Mockup */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard className="overflow-hidden" glow>
              {/* WhatsApp Header */}
              <div className="flex items-center gap-3 border-b border-border bg-[#075E54]/40 px-4 py-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">GoGaga AI Assistant</p>
                  <p className="text-[10px] text-emerald-400">Business Account • Online</p>
                </div>
              </div>

              {/* Chat Area */}
              <div className="space-y-3 bg-[#0b141a]/60 p-4" style={{ minHeight: "360px" }}>
                {chatMessages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    className={`flex ${msg.from === "client" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg px-3 py-2 text-sm whitespace-pre-line ${
                        msg.from === "client"
                          ? "bg-[#005C4B] text-white"
                          : "bg-[#1F2C34] text-slate-200"
                      }`}
                    >
                      {msg.text}
                      {msg.hasAttachment && (
                        <div className="mt-2 flex items-center gap-2 rounded-lg border border-border bg-secondary/50 p-2">
                          <FileText className="h-4 w-4 text-emerald-400" />
                          <span className="text-xs">Thailand_Honeymoon_Proposal.pdf</span>
                        </div>
                      )}
                      <div className="mt-1 flex items-center justify-end gap-1">
                        <span className="text-[10px] text-muted-foreground">{msg.time}</span>
                        {msg.from === "ai" && <CheckCheck className="h-3 w-3 text-cyan-400" />}
                      </div>
                    </div>
                  </motion.div>
                ))}

                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="flex items-center gap-2 text-xs text-muted-foreground"
                >
                  <Bot className="h-3 w-3" />
                  AI is typing...
                </motion.div>
              </div>

              {/* Input bar */}
              <div className="flex items-center gap-2 border-t border-border bg-[#1F2C34]/60 px-4 py-3">
                <div className="flex-1 rounded-full bg-[#2A3942] px-4 py-2 text-xs text-muted-foreground">
                  Type a message...
                </div>
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#005C4B]">
                  <Send className="h-4 w-4 text-white" />
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Features List */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {automationFeatures.map((feature) => (
              <motion.div key={feature.label} variants={fadeInUp}>
                <GlassCard className="group p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-500/20">
                      <feature.icon className="h-5 w-5 text-green-400" />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-foreground group-hover:text-emerald-400 transition-colors">
                        {feature.label}
                      </h4>
                      <p className="mt-1 text-xs text-muted-foreground">{feature.desc}</p>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}

            <motion.div variants={fadeInUp} className="sm:col-span-2">
              <GlassCard className="p-4 border-green-500/20 bg-green-500/5">
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-8 w-8 text-green-400" />
                  <div>
                    <p className="font-medium text-foreground">67% higher open rates vs email</p>
                    <p className="text-sm text-muted-foreground">
                      WhatsApp automation drives 3x faster lead conversion for travel agents
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
