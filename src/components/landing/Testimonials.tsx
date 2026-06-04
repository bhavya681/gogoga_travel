"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { GlassCard } from "@/components/shared/GlassCard";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Founder",
    company: "Wanderlust Travels, Mumbai",
    content: "GoGaga transformed our agency. We went from 10 itineraries a week to 50+ with AI automation. Our clients love the branded proposals.",
    rating: 5,
    avatar: "RK",
  },
  {
    name: "Priya Sharma",
    role: "Travel Consultant",
    company: "Freelance, Delhi",
    content: "As a solo agent, I couldn't compete with big agencies. GoGaga's AI gives me enterprise-level tools at a fraction of the cost.",
    rating: 5,
    avatar: "PS",
  },
  {
    name: "Amit Patel",
    role: "Director",
    company: "Paradise Holidays, Ahmedabad",
    content: "The WhatsApp automation alone saved us 20 hours per week. Lead conversion jumped 3x in the first month. Absolutely game-changing.",
    rating: 5,
    avatar: "AP",
  },
  {
    name: "Sneha Reddy",
    role: "CEO",
    company: "TripCraft Startup, Bangalore",
    content: "We built our entire travel platform on GoGaga's API. White-label branding, AI itineraries, and CRM — all in one stack.",
    rating: 5,
    avatar: "SR",
  },
  {
    name: "Vikram Singh",
    role: "Franchise Owner",
    company: "GoExplore Network, 12 locations",
    content: "Managing 12 franchise locations was chaos. GoGaga's centralized CRM and AI tools brought everything under one roof.",
    rating: 5,
    avatar: "VS",
  },
  {
    name: "Ananya Iyer",
    role: "Honeymoon Specialist",
    company: "Romantic Escapes, Chennai",
    content: "The AI understands honeymoon preferences perfectly. It suggests romantic add-ons and premium hotels that my clients adore.",
    rating: 5,
    avatar: "AI",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="section-surface section-muted relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Success Stories"
          title="Loved by Travel"
          highlight="Professionals"
          description="Join 3,000+ travel agents who've transformed their business with GoGaga AI."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              variants={fadeInUp}
              animate={{ y: [0, index % 2 === 0 ? -5 : 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: index * 0.5 }}
            >
              <GlassCard className="relative h-full p-6">
                <Quote className="absolute right-4 top-4 h-8 w-8 text-emerald-500/10" />

                <div className="mb-4 flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-emerald-400 text-emerald-400" />
                  ))}
                </div>

                <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  &quot;{testimonial.content}&quot;
                </p>

                <div className="flex items-center gap-3">
                  <div className="relative">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      className="absolute -inset-1 rounded-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-emerald-500 opacity-60 blur-[2px]"
                    />
                    <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 text-sm font-bold text-white ring-2 ring-slate-900">
                      {testimonial.avatar}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
