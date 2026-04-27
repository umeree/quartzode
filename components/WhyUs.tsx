"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Zap,
  Globe,
  Lock,
  HeartHandshake,
  BarChart3,
  Clock,
} from "lucide-react";

const DIFFERENTIATORS = [
  {
    icon: Zap,
    title: "Speed Without Shortcuts",
    description:
      "We ship production-ready code in weeks, not quarters — using battle-tested systems, not prototypes dressed as products.",
    color: "#00E5CC",
  },
  {
    icon: Globe,
    title: "Global Delivery, Local Thinking",
    description:
      "A distributed team across 6 time zones means we work while you sleep — and we always communicate in your timezone's business hours.",
    color: "#8B5CF6",
  },
  {
    icon: Lock,
    title: "Security by Architecture",
    description:
      "We don't bolt on security as an afterthought. Every system we build starts with threat modeling and ends with a penetration test.",
    color: "#00E5CC",
  },
  {
    icon: HeartHandshake,
    title: "Partnership, Not Freelancing",
    description:
      "We assign dedicated team leads who own outcomes — not just tasks. Your KPIs are our KPIs from day one.",
    color: "#8B5CF6",
  },
  {
    icon: BarChart3,
    title: "Data-Driven Development",
    description:
      "Every feature ships with analytics instrumentation. We measure impact, not effort — and iterate until the metrics move.",
    color: "#00E5CC",
  },
  {
    icon: Clock,
    title: "Long-Term Reliability",
    description:
      "70% of our revenue comes from repeat clients. We design systems that your team can own and evolve long after we hand off.",
    color: "#8B5CF6",
  },
];

export default function WhyUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="why-us" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0e]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(139,92,246,0.05),transparent)]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-20" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <div className="w-4 h-px bg-[#00E5CC]" />
            <span className="section-label">Why Quartzode</span>
            <div className="w-4 h-px bg-[#00E5CC]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-lg text-[#F0EFF8] mb-6"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            The Bar Others{" "}
            <span className="text-gradient-purple">Say They Meet.</span>
            <br />
            We Actually Do.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="body-lg"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Choosing a software partner is high-stakes. Here&apos;s what
            separates Quartzode from the agencies that overpromise and underdeliver.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1C1C24] rounded-2xl overflow-hidden border border-[#1C1C24]">
          {DIFFERENTIATORS.map((item, i) => (
            <DiffCard key={item.title} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DiffCard({
  item,
  index,
}: {
  item: (typeof DIFFERENTIATORS)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const Icon = item.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="group bg-[#0e0e12] p-8 hover:bg-[#141418] transition-colors duration-300 cursor-default"
    >
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
        style={{
          background: `${item.color}12`,
          border: `1px solid ${item.color}20`,
        }}
      >
        <Icon size={18} style={{ color: item.color }} />
      </div>

      <h3
        className="text-base font-display mb-3 text-[#F0EFF8]"
        style={{ fontFamily: "Syne, sans-serif", fontWeight: 600 }}
      >
        {item.title}
      </h3>

      <p
        className="text-[#8884A0] text-sm leading-relaxed"
        style={{ fontFamily: "Outfit, sans-serif" }}
      >
        {item.description}
      </p>
    </motion.div>
  );
}
