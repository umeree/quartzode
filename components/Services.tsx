"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Code2,
  Smartphone,
  Cloud,
  Cpu,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

const SERVICES = [
  {
    icon: Code2,
    title: "Custom Web Platforms",
    description:
      "We architect enterprise-grade web applications — from internal tools that save 40 hours/week to customer-facing platforms that handle millions of transactions.",
    tags: ["React", "Next.js", "Node.js"],
    accent: "#00E5CC",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Native-quality iOS and Android apps built with React Native. We've shipped apps with 4.8★ ratings and 1M+ downloads — yours could be next.",
    tags: ["iOS", "Android", "React Native"],
    accent: "#8B5CF6",
  },
  {
    icon: Cloud,
    title: "Cloud Architecture",
    description:
      "Scalable, cost-efficient infrastructure designed to grow with your business. Zero-downtime deployments. 99.99% uptime guarantees built into every architecture decision.",
    tags: ["AWS", "GCP", "Kubernetes"],
    accent: "#00E5CC",
  },
  {
    icon: Cpu,
    title: "AI & Automation",
    description:
      "Embed intelligence directly into your product. From GPT-powered workflows to computer vision pipelines — we make your software think.",
    tags: ["LLMs", "MLOps", "Automation"],
    accent: "#8B5CF6",
  },
  {
    icon: ShieldCheck,
    title: "Security & Compliance",
    description:
      "SOC 2, GDPR, HIPAA — we engineer compliance in from day one, so you never have to scramble before an enterprise deal closes.",
    tags: ["SOC 2", "GDPR", "Penetration Testing"],
    accent: "#00E5CC",
  },
  {
    icon: TrendingUp,
    title: "Growth Engineering",
    description:
      "We don't just ship features — we instrument them. Analytics, A/B testing, and conversion optimization baked into every sprint.",
    tags: ["Analytics", "A/B Testing", "CRO"],
    accent: "#8B5CF6",
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="relative py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(0,229,204,0.04),transparent)]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <div className="w-4 h-px bg-[#00E5CC]" />
            <span className="section-label">What We Build</span>
            <div className="w-4 h-px bg-[#00E5CC]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-lg text-[#F0EFF8] mb-6"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Every Layer.{" "}
            <span className="text-gradient-cyan">Every Stack.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="body-lg max-w-xl mx-auto"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            We go deep on every discipline so you don&apos;t have to stitch
            together four agencies to ship one product.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: (typeof SERVICES)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const Icon = service.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className="group relative rounded-2xl border border-[#1C1C24] bg-[#0e0e12] p-8 overflow-hidden cursor-default"
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${service.accent}10, transparent 70%)`,
        }}
      />

      {/* Top accent line on hover */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `linear-gradient(90deg, transparent, ${service.accent}60, transparent)`,
        }}
      />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 border transition-colors duration-300"
        style={{
          background: `${service.accent}12`,
          borderColor: `${service.accent}20`,
        }}
      >
        <Icon size={22} style={{ color: service.accent }} />
      </div>

      {/* Title */}
      <h3
        className="heading-md text-lg mb-3 text-[#F0EFF8] group-hover:text-gradient-cyan transition-all"
        style={{ fontFamily: "Syne, sans-serif", fontSize: "1.15rem" }}
      >
        {service.title}
      </h3>

      {/* Description */}
      <p
        className="text-[#8884A0] text-sm leading-relaxed mb-6"
        style={{ fontFamily: "Outfit, sans-serif" }}
      >
        {service.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {service.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 rounded-full text-xs border"
            style={{
              fontFamily: "JetBrains Mono, monospace",
              color: service.accent,
              borderColor: `${service.accent}25`,
              background: `${service.accent}08`,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
