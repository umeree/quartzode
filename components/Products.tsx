"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Download, ChevronRight, Apple, Play } from "lucide-react";

const PRODUCTS = [
  {
    name: "Trackify",
    category: "Productivity",
    tagline: "The habit tracker that actually sticks.",
    description:
      "AI-powered habit tracking with streak intelligence and behavioral nudges. Over 2M users rebuilt their routines with Trackify.",
    rating: 4.9,
    reviews: "18.4k",
    downloads: "2.1M",
    platform: ["iOS", "Android"],
    gradient: "from-[#00E5CC]/20 via-[#0e0e12] to-[#0e0e12]",
    iconGradient: "from-[#00E5CC] to-[#0284c7]",
    badge: "Editor's Choice",
    badgeColor: "#00E5CC",
  },
  {
    name: "Vaultly",
    category: "Finance",
    tagline: "Your money. Zero guesswork.",
    description:
      "Personal finance dashboard with real-time bank sync, smart budgets, and cash flow forecasting. Used by 800k+ users to save an average of $340/month.",
    rating: 4.8,
    reviews: "9.2k",
    downloads: "820K",
    platform: ["iOS", "Android"],
    gradient: "from-[#8B5CF6]/20 via-[#0e0e12] to-[#0e0e12]",
    iconGradient: "from-[#8B5CF6] to-[#6d28d9]",
    badge: "Top Finance App",
    badgeColor: "#8B5CF6",
  },
  {
    name: "Launchy",
    category: "Developer Tools",
    tagline: "Ship faster. Deploy smarter.",
    description:
      "CI/CD pipeline manager with one-tap deployments, live log streaming, and incident alerting. Adopted by 4,000+ dev teams worldwide.",
    rating: 4.7,
    reviews: "3.1k",
    downloads: "450K",
    platform: ["iOS"],
    gradient: "from-[#f59e0b]/20 via-[#0e0e12] to-[#0e0e12]",
    iconGradient: "from-[#f59e0b] to-[#d97706]",
    badge: "Developer Favorite",
    badgeColor: "#f59e0b",
  },
];

export default function Products() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="products" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0a0a0e]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_50%,rgba(139,92,246,0.05),transparent)]" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-20" ref={ref}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <div className="w-4 h-px bg-[#00E5CC]" />
            <span className="section-label">Our Products</span>
            <div className="w-4 h-px bg-[#00E5CC]" />
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="heading-lg text-[#F0EFF8] max-w-lg"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Apps We Built.{" "}
              <span className="text-gradient-purple">Millions Downloaded.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[#8884A0] text-sm max-w-xs leading-relaxed"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Beyond client work, we publish our own apps — proving our
              playbook in the market before we apply it to yours.
            </motion.p>
          </div>
        </div>

        {/* Product Cards */}
        <div className="space-y-6">
          {PRODUCTS.map((product, i) => (
            <ProductCard key={product.name} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  index,
}: {
  product: (typeof PRODUCTS)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.005 }}
      className="group relative rounded-2xl border border-[#1C1C24] bg-[#0e0e12] overflow-hidden cursor-pointer"
    >
      {/* Gradient overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-r ${product.gradient} opacity-60 group-hover:opacity-100 transition-opacity duration-500`}
      />

      <div className="relative flex flex-col md:flex-row md:items-center gap-6 p-8">
        {/* App Icon */}
        <div
          className={`flex-shrink-0 w-20 h-20 rounded-2xl bg-gradient-to-br ${product.iconGradient} flex items-center justify-center shadow-lg`}
        >
          <span
            className="text-white font-display font-800 text-3xl"
            style={{ fontFamily: "Syne, sans-serif", fontWeight: 800 }}
          >
            {product.name[0]}
          </span>
        </div>

        {/* Info */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <span
              className="section-label text-[10px]"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              {product.category}
            </span>
            <span
              className="px-2 py-0.5 rounded text-[10px] font-medium border"
              style={{
                color: product.badgeColor,
                borderColor: `${product.badgeColor}30`,
                background: `${product.badgeColor}10`,
                fontFamily: "Outfit, sans-serif",
              }}
            >
              {product.badge}
            </span>
          </div>

          <h3
            className="text-2xl font-display mb-1"
            style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
          >
            {product.name}
          </h3>

          <p
            className="text-[#00E5CC] text-sm font-medium mb-3"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            {product.tagline}
          </p>

          <p
            className="text-[#8884A0] text-sm leading-relaxed max-w-xl"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            {product.description}
          </p>
        </div>

        {/* Stats & Platforms */}
        <div className="flex flex-col gap-5 md:items-end">
          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className="text-[#f59e0b] fill-[#f59e0b]"
                />
              ))}
            </div>
            <span
              className="text-sm text-[#F0EFF8] font-medium"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              {product.rating}
            </span>
            <span
              className="text-xs text-[#8884A0]"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              ({product.reviews})
            </span>
          </div>

          {/* Downloads */}
          <div className="flex items-center gap-1.5 text-[#8884A0]">
            <Download size={13} />
            <span
              className="text-sm"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              {product.downloads} downloads
            </span>
          </div>

          {/* Platform badges */}
          <div className="flex gap-2">
            {product.platform.includes("iOS") && (
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141418] border border-[#1C1C24] text-xs text-[#F0EFF8]">
                <Apple size={12} />
                App Store
              </span>
            )}
            {product.platform.includes("Android") && (
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141418] border border-[#1C1C24] text-xs text-[#F0EFF8]">
                <Play size={12} className="text-[#34d399]" />
                Google Play
              </span>
            )}
          </div>

          {/* CTA */}
          <button
            className="flex items-center gap-1.5 text-sm font-medium text-[#00E5CC] group-hover:underline transition-all"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            View Case Study
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
