"use client";

import { motion } from "framer-motion";
import { Github, Twitter, Linkedin, ArrowUpRight, Mail } from "lucide-react";

const FOOTER_LINKS = {
  Company: [
    { label: "About Us", href: "#why-us" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Process", href: "#process" },
    { label: "Careers", href: "#" },
  ],
  Products: [
    { label: "Trackify", href: "#products" },
    { label: "Vaultly", href: "#products" },
    { label: "Launchy", href: "#products" },
    { label: "App Store", href: "#" },
    { label: "Google Play", href: "#" },
  ],
  Resources: [
    { label: "Blog", href: "#" },
    { label: "Case Studies", href: "#portfolio" },
    { label: "Docs", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};

const SOCIALS = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Mail, href: "mailto:hello@quartzode.com", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[#1C1C24] bg-[#070709] overflow-hidden">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-[#00E5CC]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main footer row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 py-20">
          {/* Brand column */}
          <div className="col-span-2">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group mb-6">
              <div className="relative w-7 h-7">
                <div className="absolute inset-0 bg-[#00E5CC] rounded-md rotate-45 scale-75" />
              </div>
              <span
                className="font-display font-700 text-lg tracking-tight text-[#F0EFF8]"
                style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}
              >
                Quartzode
              </span>
            </a>

            <p
              className="text-sm text-[#8884A0] leading-relaxed max-w-xs mb-8"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              Premium custom software & mobile apps for companies that compete
              on their technology. Based globally. Working everywhere.
            </p>

            {/* Socials */}
            <div className="flex items-center gap-3">
              {SOCIALS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg border border-[#1C1C24] hover:border-[#2A2A36] hover:bg-[#0e0e12] flex items-center justify-center text-[#8884A0] hover:text-[#F0EFF8] transition-all duration-200"
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h4
                className="text-xs font-semibold text-[#F0EFF8] uppercase tracking-widest mb-5"
                style={{ fontFamily: "JetBrains Mono, monospace" }}
              >
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-[#8884A0] hover:text-[#F0EFF8] transition-colors duration-200"
                      style={{ fontFamily: "Outfit, sans-serif" }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="border-t border-[#1C1C24] py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p
                className="text-[#F0EFF8] font-display font-600 mb-1"
                style={{ fontFamily: "Syne, sans-serif", fontWeight: 600 }}
              >
                Ready to build something remarkable?
              </p>
              <p
                className="text-sm text-[#8884A0]"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                hello@quartzode.com · Available for new projects
              </p>
            </div>
            <a
              href="#contact"
              className="btn-primary flex-shrink-0 group"
            >
              Start a Conversation
              <ArrowUpRight
                size={15}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#1C1C24] py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="text-xs text-[#4A4860]"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            © {new Date().getFullYear()} Quartzode Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#34d399] animate-pulse" />
            <span
              className="text-xs text-[#4A4860]"
              style={{ fontFamily: "JetBrains Mono, monospace" }}
            >
              All systems operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
