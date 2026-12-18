"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Briefcase, CheckCircle2, MapPin, ChevronDown, ChevronUp } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

export function Experience() {
  const { t } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const spine = spineRef.current;
    const container = containerRef.current;
    if (!spine || !container) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      spine.style.transform = "scaleY(1)";
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        spine,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.8,
          },
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="py-20 lg:py-28 bg-[var(--bg-primary)] border-b border-[var(--border)] overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6 space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              {t.experience.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[var(--ink)] sm:text-5xl">
              {t.experience.heading}
            </h2>
          </div>
          <p className="lg:col-span-6 text-base text-[var(--text-secondary)]">
            {t.experience.subtitle}
          </p>
        </div>

        {/* Alternating Asymmetric Timeline */}
        <div ref={containerRef} className="relative">
          {/* Background Track Spine */}
          <div
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-[var(--border)]"
            aria-hidden="true"
          />
          {/* GSAP Scrubbed Glowing Progress Spine */}
          <div
            ref={spineRef}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 origin-top bg-gradient-to-b from-[var(--accent)] via-[#3B82F6] to-[var(--accent)] shadow-[0_0_12px_rgba(29,104,238,0.6)]"
            aria-hidden="true"
          />

          <div className="space-y-12">
            {t.experience.items.map((exp, idx) => {
              const meta = EXPERIENCES.find((e) => e.id === exp.id);
              const isLeft = idx % 2 === 0;
              const isExpanded = expandedId === exp.id;
              const indexNum = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={exp.id}
                  className={`relative flex flex-col md:flex-row ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  } items-start md:items-center`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-6 md:top-1/2 md:-translate-y-1/2 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--bg-primary)] bg-[var(--accent)] text-white shadow-[0_0_16px_rgba(29,104,238,0.55)]">
                    <Briefcase className="h-3.5 w-3.5" />
                  </div>

                  {/* Card Column */}
                  <div className={`w-full pl-12 md:pl-0 md:w-[46%] ${isLeft ? "md:pr-8" : "md:pl-8"}`}>
                    <SpotlightCard
                      indexNum={indexNum}
                      exp={exp}
                      meta={meta}
                      isExpanded={isExpanded}
                      onToggle={() => setExpandedId(isExpanded ? null : exp.id)}
                      viewCertLabel={t.experience.viewCert}
                      viewContribLabel={t.experience.viewContrib}
                      hideContribLabel={t.experience.hideContrib}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function SpotlightCard({
  indexNum,
  exp,
  meta,
  isExpanded,
  onToggle,
  viewCertLabel,
  viewContribLabel,
  hideContribLabel,
}: {
  indexNum: string;
  exp: {
    id: string;
    role: string;
    organization: string;
    location: string;
    period: string;
    summary: string;
    responsibilities: readonly string[];
  };
  meta?: { certificateFile?: string; skills: string[] };
  isExpanded: boolean;
  onToggle: () => void;
  viewCertLabel: string;
  viewContribLabel: string;
  hideContribLabel: string;
}) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_14px_35px_-15px_rgba(15,23,42,0.08)] transition-colors duration-300 hover:border-[var(--accent)]/50"
    >
      {/* Cursor-Tracking Spotlight Glow */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(320px circle at ${mousePos.x}px ${mousePos.y}px, rgba(29, 104, 238, 0.09), transparent 70%)`,
        }}
        aria-hidden="true"
      />

      {/* Giant Watermark Index */}
      <span
        className="pointer-events-none select-none absolute right-4 top-2 font-display text-6xl font-extrabold text-[var(--ink)]/[0.04]"
        aria-hidden="true"
      >
        {indexNum}
      </span>

      <div className="relative z-10 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-[var(--surface-muted)] px-3 py-1 font-mono text-[11px] font-bold text-[var(--accent)]">
            {exp.period}
          </span>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)]">
            <MapPin className="h-3 w-3 text-[var(--accent)]" />
            {exp.location}
          </span>
        </div>

        <div>
          <h3 className="font-display text-xl font-bold text-[var(--ink)]">{exp.role}</h3>
          <p className="text-sm font-semibold text-[var(--text-secondary)] mt-0.5">{exp.organization}</p>
        </div>

        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{exp.summary}</p>

        {meta?.skills && (
          <div className="flex flex-wrap gap-1.5">
            {meta.skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-[var(--border)] bg-[var(--bg-primary)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
          <button
            type="button"
            onClick={onToggle}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)] transition"
          >
            <span>{isExpanded ? hideContribLabel : viewContribLabel}</span>
            {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>

          {meta?.certificateFile && (
            <a
              href={meta.certificateFile}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/40 bg-[var(--surface-muted)] px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--accent)] transition hover:bg-[var(--accent)] hover:text-white"
            >
              <span>{viewCertLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.ul
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden space-y-2 border-t border-[var(--border)] pt-3"
            >
              {exp.responsibilities.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--accent)] mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
