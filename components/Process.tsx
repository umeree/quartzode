"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Search,
  Layout,
  Code2,
  Rocket,
  RefreshCw,
} from "lucide-react";

const STEPS = [
  {
    number: "01",
    icon: Search,
    title: "Discovery & Strategy",
    duration: "Week 1–2",
    description:
      "We dig into your business model, users, and competitive landscape. You get a product strategy doc, technical architecture, and a fixed-scope proposal — no surprises later.",
    deliverables: ["Product Strategy Doc", "Technical Architecture", "Fixed-Price Proposal"],
  },
  {
    number: "02",
    icon: Layout,
    title: "Design & Prototype",
    duration: "Week 2–4",
    description:
      "High-fidelity Figma designs and an interactive prototype reviewed weekly. We don't start writing production code until you love what we're building.",
    deliverables: ["Figma Designs", "Clickable Prototype", "Design System"],
  },
  {
    number: "03",
    icon: Code2,
    title: "Engineering Sprints",
    duration: "Week 4–10",
    description:
      "Two-week sprints with live staging previews you can test after every cycle. Daily async updates. Weekly syncs. Zero black-box periods.",
    deliverables: ["Biweekly Demos", "CI/CD Pipeline", "Code Reviews"],
  },
  {
    number: "04",
    icon: Rocket,
    title: "Launch & QA",
    duration: "Week 10–12",
    description:
      "Full QA pass, performance audit, security scan, and monitored rollout. We stay on-call for 30 days post-launch at no extra charge.",
    deliverables: ["QA Report", "Performance Audit", "30-Day Support"],
  },
  {
    number: "05",
    icon: RefreshCw,
    title: "Growth & Iteration",
    duration: "Ongoing",
    description:
      "Monthly retainer sprints to ship features based on user data. We become your embedded engineering team — or hand off cleanly to yours.",
    deliverables: ["Monthly Sprints", "Analytics Review", "Roadmap Planning"],
  },
];

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="process" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_100%_50%,rgba(0,229,204,0.04),transparent)]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <div className="w-4 h-px bg-[#00E5CC]" />
            <span className="section-label">How We Work</span>
            <div className="w-4 h-px bg-[#00E5CC]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-lg text-[#F0EFF8] mb-6"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Predictable Process.{" "}
            <span className="text-gradient-cyan">Zero Surprises.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="body-lg max-w-xl mx-auto"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Our 5-phase framework has been refined across 150+ projects. You
            always know what&apos;s happening, what comes next, and when.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[28px] lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#1C1C24] to-transparent hidden sm:block" />

          <div className="space-y-8">
            {STEPS.map((step, i) => (
              <ProcessStep key={step.number} step={step} index={i} isLeft={i % 2 === 0} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessStep({
  step,
  index,
  isLeft,
}: {
  step: (typeof STEPS)[0];
  index: number;
  isLeft: boolean;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = step.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`relative flex flex-col lg:flex-row items-start gap-8 ${
        isLeft ? "lg:flex-row" : "lg:flex-row-reverse"
      }`}
    >
      {/* Timeline dot */}
      <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 top-8 z-10">
        <div className="w-10 h-10 rounded-full bg-[#0e0e12] border-2 border-[#00E5CC] flex items-center justify-center">
          <Icon size={16} className="text-[#00E5CC]" />
        </div>
      </div>

      {/* Card */}
      <div
        className={`w-full lg:w-[46%] group rounded-2xl border border-[#1C1C24] bg-[#0e0e12] p-7 hover:border-[#2A2A36] hover:bg-[#141418] transition-all duration-300 ${
          isLeft ? "lg:mr-auto" : "lg:ml-auto"
        }`}
      >
        {/* Step number + duration */}
        <div className="flex items-center justify-between mb-4">
          <span
            className="text-5xl font-display font-800 text-[#1C1C24] leading-none select-none"
            style={{ fontFamily: "Syne, sans-serif", fontWeight: 800 }}
          >
            {step.number}
          </span>
          <span
            className="px-3 py-1 rounded-full text-xs border border-[#1C1C24] text-[#8884A0]"
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            {step.duration}
          </span>
        </div>

        <div className="flex items-center gap-2 mb-3 lg:hidden">
          <div className="w-8 h-8 rounded-lg bg-[#00E5CC]/10 border border-[#00E5CC]/20 flex items-center justify-center">
            <Icon size={14} className="text-[#00E5CC]" />
          </div>
        </div>

        <h3
          className="text-lg font-display mb-3 text-[#F0EFF8]"
          style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
        >
          {step.title}
        </h3>

        <p
          className="text-[#8884A0] text-sm leading-relaxed mb-5"
          style={{ fontFamily: "Outfit, sans-serif" }}
        >
          {step.description}
        </p>

        {/* Deliverables */}
        <div className="flex flex-wrap gap-2">
          {step.deliverables.map((d) => (
            <span
              key={d}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-[#00E5CC]/05 border border-[#00E5CC]/15 text-[#00E5CC]"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              <span className="w-1 h-1 rounded-full bg-[#00E5CC] inline-block" />
              {d}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
