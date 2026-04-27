"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, TrendingUp } from "lucide-react";

const CASES = [
  {
    client: "FinTech Startup",
    project: "Real-Time Trading Dashboard",
    description:
      "Rebuilt a legacy trading interface handling 300k daily transactions. Reduced data latency from 4.2s to 94ms and cut infrastructure costs by 62%.",
    metrics: [
      { label: "Latency Reduction", value: "97%" },
      { label: "Cost Savings", value: "$840k/yr" },
      { label: "User Retention", value: "+44%" },
    ],
    tags: ["React", "WebSockets", "AWS Lambda"],
    gradient: "from-[#00E5CC]/15 to-transparent",
    accentColor: "#00E5CC",
    category: "FinTech",
  },
  {
    client: "Healthcare SaaS",
    project: "HIPAA-Compliant Patient Portal",
    description:
      "Full-stack patient management platform deployed across 120 clinics in 8 states. Passed SOC 2 Type II audit on first attempt.",
    metrics: [
      { label: "Clinics Deployed", value: "120+" },
      { label: "Patient Records", value: "2.4M" },
      { label: "Audit Pass Rate", value: "100%" },
    ],
    tags: ["Next.js", "HIPAA", "PostgreSQL"],
    gradient: "from-[#8B5CF6]/15 to-transparent",
    accentColor: "#8B5CF6",
    category: "Healthcare",
  },
  {
    client: "E-Commerce Brand",
    project: "AI-Personalized Shopping Engine",
    description:
      "Recommendation engine using collaborative filtering and real-time behavioral signals. Launched in 6 weeks, drove 28% lift in average order value.",
    metrics: [
      { label: "AOV Increase", value: "+28%" },
      { label: "Conversion Rate", value: "+19%" },
      { label: "Time to Ship", value: "6 weeks" },
    ],
    tags: ["Python", "ML", "FastAPI"],
    gradient: "from-[#f59e0b]/15 to-transparent",
    accentColor: "#f59e0b",
    category: "E-Commerce",
  },
  {
    client: "B2B SaaS",
    project: "Enterprise Workflow Automation",
    description:
      "No-code workflow builder that replaced three separate tools for a 500-person operations team. Reduced manual processing by 76 hours per week.",
    metrics: [
      { label: "Hours Saved/week", value: "76hrs" },
      { label: "ROI Year 1", value: "9.4x" },
      { label: "Adoption Rate", value: "94%" },
    ],
    tags: ["Node.js", "React Flow", "MongoDB"],
    gradient: "from-[#34d399]/15 to-transparent",
    accentColor: "#34d399",
    category: "SaaS",
  },
];

export default function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="portfolio" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_20%_50%,rgba(0,229,204,0.04),transparent)]" />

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
            <span className="section-label">Case Studies</span>
            <div className="w-4 h-px bg-[#00E5CC]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-lg text-[#F0EFF8] mb-6"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Results, Not{" "}
            <span className="text-gradient-cyan">Résumés</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="body-lg max-w-xl mx-auto"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            Every project is a business outcome first and a technical
            achievement second.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {CASES.map((c, i) => (
            <CaseCard key={c.project} caseStudy={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseCard({
  caseStudy,
  index,
}: {
  caseStudy: (typeof CASES)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      className="group relative rounded-2xl border border-[#1C1C24] bg-[#0e0e12] p-8 overflow-hidden cursor-pointer"
    >
      {/* Gradient top */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${caseStudy.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
      />

      {/* Arrow link icon */}
      <motion.div
        whileHover={{ scale: 1.1 }}
        className="absolute top-6 right-6 w-9 h-9 rounded-full border border-[#1C1C24] flex items-center justify-center group-hover:border-[#2A2A36] transition-all"
      >
        <ArrowUpRight size={15} className="text-[#8884A0] group-hover:text-[#F0EFF8] transition-colors" />
      </motion.div>

      <div className="relative">
        {/* Category tag */}
        <span
          className="inline-block px-3 py-1 rounded text-xs border mb-5"
          style={{
            fontFamily: "JetBrains Mono, monospace",
            color: caseStudy.accentColor,
            borderColor: `${caseStudy.accentColor}25`,
            background: `${caseStudy.accentColor}08`,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            fontSize: "0.65rem",
          }}
        >
          {caseStudy.category}
        </span>

        <h3
          className="text-xl font-display mb-3 text-[#F0EFF8] group-hover:text-white transition-colors"
          style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
        >
          {caseStudy.project}
        </h3>

        <p
          className="text-[#8884A0] text-sm leading-relaxed mb-6"
          style={{ fontFamily: "Outfit, sans-serif" }}
        >
          {caseStudy.description}
        </p>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {caseStudy.metrics.map((m) => (
            <div key={m.label} className="text-center">
              <div
                className="text-xl font-display font-700 mb-1"
                style={{
                  fontFamily: "Syne, sans-serif",
                  fontWeight: 700,
                  color: caseStudy.accentColor,
                }}
              >
                {m.value}
              </div>
              <div
                className="text-[10px] text-[#8884A0] leading-tight"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {caseStudy.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full text-[11px] bg-[#141418] border border-[#1C1C24] text-[#8884A0]"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
