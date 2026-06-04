"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect } from "react";
import { FloatingParticles } from "@/components/shared/FloatingParticles";

export function RegisterBackground() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 20 });
  const sy = useSpring(my, { stiffness: 50, damping: 20 });
  const orb1X = useTransform(sx, (v) => v * 0.02);
  const orb1Y = useTransform(sy, (v) => v * 0.02);
  const orb2X = useTransform(sx, (v) => v * -0.015);
  const orb2Y = useTransform(sy, (v) => v * -0.015);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mx.set(e.clientX - cx);
      my.set(e.clientY - cy);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="register-grid-bg absolute inset-0 opacity-60" />
      <FloatingParticles />
      <motion.div
        style={{ x: orb1X, y: orb1Y }}
        className="absolute -left-32 top-20 h-[420px] w-[420px] rounded-full bg-emerald-500/20 blur-[100px] dark:bg-emerald-500/25"
      />
      <motion.div
        style={{ x: orb2X, y: orb2Y }}
        className="absolute -right-24 top-1/3 h-[360px] w-[360px] rounded-full bg-cyan-500/15 blur-[90px] dark:bg-cyan-500/20"
      />
      <motion.div
        animate={{ opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute left-1/2 top-0 h-[300px] w-[min(90%,800px)] -translate-x-1/2 rounded-full bg-emerald-400/10 blur-[80px]"
      />
    </div>
  );
}
