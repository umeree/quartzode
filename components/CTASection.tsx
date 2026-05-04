"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";

const BUDGET_OPTIONS = [
  "$10k – $30k",
  "$30k – $100k",
  "$100k – $300k",
  "$300k+",
];

const PROJECT_TYPES = [
  "Web App",
  "Mobile App",
  "AI / Automation",
  "Cloud Architecture",
  "Full Product Build",
];

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "",
    budget: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey || accessKey === "your-web3forms-access-key-here") {
      setError("Web3Forms access key is missing. Please add it to your .env.local file.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...form,
          access_key: accessKey,
          subject: `New Project Inquiry from ${form.name}`,
          from_name: form.name,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
      } else {
        setError(result.message || "Failed to submit form. Please try again.");
      }
    } catch (err) {
      setError("An network error occurred. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(0,229,204,0.06),transparent)]" />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Copy */}
          <div ref={ref}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-6"
            >
              <div className="w-4 h-px bg-[#00E5CC]" />
              <span className="section-label">Start a Project</span>
              <div className="w-4 h-px bg-[#00E5CC]" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="heading-lg text-[#F0EFF8] mb-6"
              style={{ fontFamily: "Syne, sans-serif" }}
            >
              Your Product Idea{" "}
              <span className="text-gradient-cyan">Deserves Better</span> Than
              an Average Dev Shop.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="body-lg mb-10"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Tell us what you&apos;re building. We&apos;ll respond within 24
              hours with a honest assessment and a path forward — no sales
              pressure, no generic proposals.
            </motion.p>

            {/* What to expect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-4"
            >
              {[
                "Response within 24 hours from a senior engineer (not sales)",
                "Free technical assessment of your requirements",
                "Fixed-scope proposal or clear reason why we&apos;re not the right fit",
                "NDA available on request",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#00E5CC]/10 border border-[#00E5CC]/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Check size={11} className="text-[#00E5CC]" />
                  </div>
                  <span
                    className="text-sm text-[#8884A0]"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                    dangerouslySetInnerHTML={{ __html: item }}
                  />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {submitted ? (
              <div className="rounded-2xl border border-[#00E5CC]/30 bg-[#00E5CC]/05 p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-[#00E5CC]/10 border border-[#00E5CC]/30 flex items-center justify-center mx-auto mb-6">
                  <Check size={28} className="text-[#00E5CC]" />
                </div>
                <h3
                  className="text-2xl font-display font-700 text-[#F0EFF8] mb-3"
                  style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
                >
                  We&apos;ve Got Your Brief
                </h3>
                <p
                  className="text-[#8884A0]"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  Expect a message from our team within 24 hours. Check your
                  inbox — we&apos;ll be in touch with a real response, not an
                  autoresponder.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-[#1C1C24] bg-[#0e0e12] p-8 space-y-5"
              >
                {/* Top accent */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-[#00E5CC]/40 to-transparent" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <FormField
                    label="Your Name"
                    placeholder="Alex Johnson"
                    value={form.name}
                    onChange={(v) => setForm({ ...form, name: v })}
                    required
                  />
                  <FormField
                    label="Work Email"
                    type="email"
                    placeholder="alex@company.com"
                    value={form.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                    required
                  />
                </div>

                <FormField
                  label="Company"
                  placeholder="Your company name"
                  value={form.company}
                  onChange={(v) => setForm({ ...form, company: v })}
                />

                {/* Project Type */}
                <div>
                  <label
                    className="block text-xs text-[#8884A0] mb-2"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    Project Type
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() =>
                          setForm({ ...form, projectType: type })
                        }
                        className={`px-3 py-1.5 rounded-lg text-xs border transition-all duration-200 ${
                          form.projectType === type
                            ? "border-[#00E5CC]/50 bg-[#00E5CC]/10 text-[#00E5CC]"
                            : "border-[#1C1C24] text-[#8884A0] hover:border-[#2A2A36]"
                        }`}
                        style={{ fontFamily: "Outfit, sans-serif" }}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Budget */}
                <div>
                  <label
                    className="block text-xs text-[#8884A0] mb-2"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    Budget Range
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {BUDGET_OPTIONS.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setForm({ ...form, budget: b })}
                        className={`px-3 py-1.5 rounded-lg text-xs border transition-all duration-200 ${
                          form.budget === b
                            ? "border-[#00E5CC]/50 bg-[#00E5CC]/10 text-[#00E5CC]"
                            : "border-[#1C1C24] text-[#8884A0] hover:border-[#2A2A36]"
                        }`}
                        style={{ fontFamily: "Outfit, sans-serif" }}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    className="block text-xs text-[#8884A0] mb-2"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    Tell us about your project
                  </label>
                  <textarea
                    rows={4}
                    placeholder="What are you building? What's the core problem it solves? Any existing tech or constraints we should know about?"
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full bg-[#141418] border border-[#1C1C24] rounded-xl px-4 py-3 text-sm text-[#F0EFF8] placeholder-[#4A4860] focus:outline-none focus:border-[#00E5CC]/40 transition-colors resize-none"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  />
                </div>

                {error && (
                  <div 
                    className="text-red-400 text-sm text-center bg-red-400/10 border border-red-400/20 rounded-lg p-3"
                    style={{ fontFamily: "Outfit, sans-serif" }}
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary justify-center py-4 text-base disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Your Brief
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>

                <p
                  className="text-xs text-center text-[#4A4860]"
                  style={{ fontFamily: "Outfit, sans-serif" }}
                >
                  No spam. No commitment. Just an honest conversation.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FormField({
  label,
  placeholder,
  type = "text",
  value,
  onChange,
  required,
}: {
  label: string;
  placeholder: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label
        className="block text-xs text-[#8884A0] mb-2"
        style={{ fontFamily: "Outfit, sans-serif" }}
      >
        {label}
        {required && <span className="text-[#00E5CC] ml-1">*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full bg-[#141418] border border-[#1C1C24] rounded-xl px-4 py-3 text-sm text-[#F0EFF8] placeholder-[#4A4860] focus:outline-none focus:border-[#00E5CC]/40 transition-colors"
        style={{ fontFamily: "Outfit, sans-serif" }}
      />
    </div>
  );
}
