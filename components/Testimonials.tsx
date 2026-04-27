"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "Marcus Chen",
    role: "CTO",
    company: "LedgerAI",
    quote:
      "We interviewed 12 agencies. Quartzode was the only team that came to the kickoff having already mapped our existing API architecture and flagged three critical bottlenecks we hadn't noticed ourselves. Six months later, our platform handles 10x the volume at 40% lower cost.",
    avatar: "MC",
    avatarGradient: "from-[#00E5CC] to-[#0284c7]",
    rating: 5,
  },
  {
    name: "Sophia Reiter",
    role: "Founder & CEO",
    company: "Halo Health",
    quote:
      "I've worked with dev shops on three previous startups. The difference with Quartzode is they actually care whether the product works in the market — not just whether it compiles. They pushed back on two features that would have hurt our retention, and they were right both times.",
    avatar: "SR",
    avatarGradient: "from-[#8B5CF6] to-[#6d28d9]",
    rating: 5,
  },
  {
    name: "Jordan Obi",
    role: "VP of Engineering",
    company: "Stackline",
    quote:
      "We handed them a Python monolith held together with duct tape and optimism. Eight weeks later, we had a microservices architecture, a CI/CD pipeline, and a codebase our own engineers were proud to work in. They didn't just fix it — they taught us how to maintain it.",
    avatar: "JO",
    avatarGradient: "from-[#f59e0b] to-[#d97706]",
    rating: 5,
  },
  {
    name: "Priya Nair",
    role: "Head of Product",
    company: "Zenly Commerce",
    quote:
      "The Quartzode team shipped our MVP in 5 weeks — a timeline that two other agencies called 'impossible.' Post-launch, they stayed engaged through our first 1,000 users and iterated on real feedback. Their code is clean enough that our new hires can onboard without a Rosetta Stone.",
    avatar: "PN",
    avatarGradient: "from-[#34d399] to-[#059669]",
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a === 0 ? TESTIMONIALS.length - 1 : a - 1));
  const next = () => setActive((a) => (a === TESTIMONIALS.length - 1 ? 0 : a + 1));
  const t = TESTIMONIALS[active];

  return (
    <section id="testimonials" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[#0a0a0e]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_100%,rgba(0,229,204,0.05),transparent)]" />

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
            <span className="section-label">Client Stories</span>
            <div className="w-4 h-px bg-[#00E5CC]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="heading-lg text-[#F0EFF8]"
            style={{ fontFamily: "Syne, sans-serif" }}
          >
            Words from the{" "}
            <span className="text-gradient-cyan">People We&apos;ve Shipped For</span>
          </motion.h2>
        </div>

        {/* Featured testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-4xl mx-auto mb-12"
        >
          <div className="relative rounded-3xl border border-[#1C1C24] bg-[#0e0e12] p-10 lg:p-14 overflow-hidden">
            {/* Subtle glow top */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-[#00E5CC]/40 to-transparent" />

            {/* Big quote icon */}
            <Quote size={48} className="text-[#1C1C24] mb-6 rotate-180" />

            <motion.p
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-xl lg:text-2xl text-[#F0EFF8] leading-relaxed mb-10 font-light"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              &ldquo;{t.quote}&rdquo;
            </motion.p>

            <motion.div
              key={`author-${active}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.avatarGradient} flex items-center justify-center flex-shrink-0`}
                >
                  <span
                    className="text-white font-display font-700 text-sm"
                    style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
                  >
                    {t.avatar}
                  </span>
                </div>
                <div>
                  <div
                    className="font-display font-600 text-[#F0EFF8]"
                    style={{ fontFamily: "Syne, sans-serif", fontWeight: 600 }}
                  >
                    {t.name}
                  </div>
                  <div
                    className="text-sm text-[#8884A0]"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    {t.role} · {t.company}
                  </div>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(t.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-[#f59e0b] fill-[#f59e0b]"
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Controls + dots */}
        <div className="flex items-center justify-center gap-6">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-[#1C1C24] hover:border-[#2A2A36] hover:bg-[#141418] flex items-center justify-center transition-all text-[#8884A0] hover:text-[#F0EFF8]"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === active
                    ? "w-6 h-2 bg-[#00E5CC]"
                    : "w-2 h-2 bg-[#1C1C24] hover:bg-[#2A2A36]"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-[#1C1C24] hover:border-[#2A2A36] hover:bg-[#141418] flex items-center justify-center transition-all text-[#8884A0] hover:text-[#F0EFF8]"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Mini cards row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
          {TESTIMONIALS.map((item, i) => (
            <button
              key={item.name}
              onClick={() => setActive(i)}
              className={`text-left p-5 rounded-xl border transition-all duration-300 ${
                i === active
                  ? "border-[#00E5CC]/30 bg-[#00E5CC]/05"
                  : "border-[#1C1C24] bg-[#0e0e12] hover:border-[#2A2A36]"
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <div
                  className={`w-8 h-8 rounded-full bg-gradient-to-br ${item.avatarGradient} flex items-center justify-center flex-shrink-0`}
                >
                  <span
                    className="text-white font-display font-700 text-xs"
                    style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
                  >
                    {item.avatar}
                  </span>
                </div>
                <div>
                  <div
                    className="text-xs font-semibold text-[#F0EFF8]"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    {item.name}
                  </div>
                  <div
                    className="text-[10px] text-[#8884A0]"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    {item.company}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
