"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.12,
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
};

const STATS = [
  { value: "150+", label: "Projects Shipped" },
  { value: "40+", label: "Countries Served" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "8M+", label: "App Downloads" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-16">
      {/* Background grid */}
      <div
        className="absolute inset-0 bg-grid-pattern bg-grid-lg opacity-100"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Radial glow center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(0,229,204,0.07)_0%,transparent_70%)] pointer-events-none" />

      {/* Top-right glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[400px] bg-[radial-gradient(ellipse_at_top_right,rgba(139,92,246,0.08)_0%,transparent_70%)] pointer-events-none" />

      {/* Floating orbs */}
      <motion.div
        animate={{ y: [0, -20, 0], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-[#00E5CC]"
      />
      <motion.div
        animate={{ y: [0, 16, 0], opacity: [0.3, 0.7, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-[#8B5CF6]"
      />
      <motion.div
        animate={{ y: [0, -14, 0], opacity: [0.2, 0.6, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/3 left-1/3 w-1 h-1 rounded-full bg-[#00E5CC]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Label pill */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#1C1C24] bg-[#0e0e12]/80 mb-8"
        >
          <Sparkles size={12} className="text-[#00E5CC]" />
          <span
            className="section-label"
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            Software that moves markets
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="heading-xl text-[#F0EFF8] mb-6 max-w-5xl mx-auto"
          style={{ fontFamily: "Syne, sans-serif" }}
        >
          We Build Software
          <br />
          <span className="text-gradient-full">
            Your Competitors Can&apos;t Copy
          </span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="body-lg max-w-2xl mx-auto mb-10"
          style={{ fontFamily: "Outfit, sans-serif" }}
        >
          From enterprise platforms to App Store hits — Quartzode engineers
          high-performance custom software and mobile apps that generate real
          revenue, retain real users, and scale without breaking.
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <a href="#contact" className="btn-primary group">
            Start Your Project
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </a>
          <a href="#portfolio" className="btn-secondary group">
            <Play size={14} className="text-[#00E5CC]" />
            View Our Work
          </a>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="relative border border-[#1C1C24] rounded-2xl bg-[#0e0e12]/60 backdrop-blur-sm overflow-hidden"
        >
          {/* Subtle top accent line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-[#00E5CC] to-transparent" />

          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-[#1C1C24]">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center justify-center py-8 px-6 group hover:bg-[#141418] transition-colors duration-300"
              >
                <span
                  className="text-3xl font-display font-800 text-gradient-cyan mb-1"
                  style={{ fontFamily: "Syne, sans-serif", fontWeight: 800 }}
                >
                  {stat.value}
                </span>
                <span
                  className="text-xs text-[#8884A0] tracking-wide"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
