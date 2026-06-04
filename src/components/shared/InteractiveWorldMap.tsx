"use client";

import { motion } from "framer-motion";

const destinations = [
  { name: "Mumbai", x: 62, y: 55, delay: 0 },
  { name: "Dubai", x: 48, y: 42, delay: 0.5 },
  { name: "Bangkok", x: 72, y: 48, delay: 1 },
  { name: "Ooty", x: 65, y: 58, delay: 1.5 },
  { name: "Goa", x: 58, y: 56, delay: 2 },
];

export function InteractiveWorldMap({ className }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 800 400" className="h-full w-full opacity-40">
        <defs>
          <linearGradient id="mapRoute" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Simplified continent shapes */}
        <ellipse cx="200" cy="180" rx="120" ry="80" fill="rgba(16,185,129,0.05)" stroke="rgba(16,185,129,0.15)" strokeWidth="1" />
        <ellipse cx="420" cy="160" rx="100" ry="70" fill="rgba(6,182,212,0.05)" stroke="rgba(6,182,212,0.15)" strokeWidth="1" />
        <ellipse cx="580" cy="200" rx="90" ry="100" fill="rgba(16,185,129,0.05)" stroke="rgba(16,185,129,0.15)" strokeWidth="1" />

        {/* Animated routes */}
        <motion.path
          d="M 496 220 Q 400 180 384 168"
          fill="none"
          stroke="url(#mapRoute)"
          strokeWidth="1.5"
          strokeDasharray="6 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
        />
        <motion.path
          d="M 496 220 Q 560 200 576 192"
          fill="none"
          stroke="url(#mapRoute)"
          strokeWidth="1.5"
          strokeDasharray="6 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 3, delay: 1, repeat: Infinity, repeatType: "reverse" }}
        />
        <motion.path
          d="M 464 232 Q 480 240 520 224"
          fill="none"
          stroke="url(#mapRoute)"
          strokeWidth="1.5"
          strokeDasharray="6 4"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 2.5, delay: 0.5, repeat: Infinity, repeatType: "reverse" }}
        />
      </svg>

      {/* Destination markers */}
      {destinations.map((dest) => (
        <motion.div
          key={dest.name}
          className="absolute"
          style={{ left: `${dest.x}%`, top: `${dest.y}%` }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: dest.delay, duration: 0.5 }}
        >
          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, delay: dest.delay }}
            className="absolute -inset-2 rounded-full bg-emerald-400/30"
          />
          <div className="relative flex h-3 w-3 items-center justify-center">
            <div className="h-2 w-2 rounded-full bg-emerald-400 shadow-glow" />
          </div>
          <span className="absolute left-4 top-0 whitespace-nowrap text-[9px] text-emerald-400/80">
            {dest.name}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
