"use client";

import { motion } from "framer-motion";
import {
  Fingerprint, Compass, ShieldCheck, Code2, Award,
  Github, Linkedin, Mail, MapPin, Sparkles, Terminal
} from "lucide-react";

const ECOSYSTEM_PILLARS = [
  {
    icon: Code2,
    title: "Engineering Focus",
    detail: "Building reliable full-stack web apps with React, Next.js, Python & FastAPI.",
    color: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: ShieldCheck,
    title: "Security Mindset",
    detail: "Applying VAPT & OWASP Top 10 principles from internships at Symbiosys & Adiroha.",
    color: "text-indigo-600 dark:text-indigo-400",
    bg: "bg-indigo-500/10",
  },
  {
    icon: Award,
    title: "Verified Milestones",
    detail: "SIH National Finalist, AAVISHKAR 2nd Place Winner, NPTEL Elite Silver Medal.",
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-500/10",
  },
  {
    icon: Compass,
    title: "Personal Interests",
    detail: "Open-source tooling, system architecture, and civic-tech safety solutions.",
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-500/10",
  },
];

export const DigitalIdentity = () => {
  return (
    <section id="identity" className="py-20 md:py-28 relative z-10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="tag-badge mb-3">
            <Fingerprint className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
            <span>Digital Identity</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--text-primary)] tracking-tight">
            Developer <span className="text-[var(--accent-primary)]">Ecosystem</span>
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)] max-w-2xl">
            A unified snapshot of my engineering identity, security discipline, and verified credentials.
          </p>
        </div>

        {/* Identity Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Digital Pass Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 glass-panel p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>ID: CKS-GVPT-2027</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Active
                </span>
              </div>

              <h3 className="text-2xl font-extrabold text-[var(--text-primary)] mb-1">
                Chaitanya Kumar Sahu
              </h3>
              <p className="text-sm font-semibold text-[var(--accent-primary)] mb-4">
                Full-Stack Developer &amp; Security-Focused Engineer
              </p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                B.Tech CSE undergraduate at Gayatri Vidya Parishad College (GVPT), Visakhapatnam. Focused on shipping clean, resilient web applications and practical full-stack systems.
              </p>
            </div>

            <div className="pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)]">
                <MapPin className="w-3.5 h-3.5 text-blue-500" />
                <span>Visakhapatnam, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <a
                  href="https://github.com/chaitu2303"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl glass-pill text-[var(--text-secondary)] hover:text-blue-600 transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/chaitanya-kumar-sahu"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl glass-pill text-[var(--text-secondary)] hover:text-blue-600 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="mailto:chaitanyakumarsahu00@gmail.com"
                  className="p-2 rounded-xl glass-pill text-[var(--text-secondary)] hover:text-blue-600 transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: 4 Ecosystem Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {ECOSYSTEM_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-panel p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform"
              >
                <div>
                  <div className={`w-10 h-10 rounded-2xl ${pillar.bg} ${pillar.color} flex items-center justify-center mb-4`}>
                    <pillar.icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-[var(--text-primary)] mb-2">
                    {pillar.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[var(--border)] flex items-center gap-1.5 text-[11px] font-mono text-[var(--text-muted)]">
                  <Sparkles className="w-3 h-3 text-blue-500" />
                  <span>Verified Profile</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
