"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/context/LanguageContext";

const STORY_STEPS = [
  {
    index: "01",
    label: "IMAGINE",
    title: "Problem-First Framing",
    description:
      "Every project starts by observing real friction—whether it is emergency SOS response in Raksha Alert or Excel-to-portal data entry in GramSetu.",
  },
  {
    index: "02",
    label: "ENGINEER",
    title: "Clean, Reliable Systems",
    description:
      "I build with TypeScript, React, Next.js, and Python/FastAPI—focusing on predictable state, fast APIs, and accessible interfaces.",
  },
  {
    index: "03",
    label: "SECURE",
    title: "Security-First Mindset",
    description:
      "VAPT internships at Adiroha Solutions and Symbiosys Technologies taught me how systems break, shaping how I validate inputs and protect data.",
  },
];

const ON_THE_BENCH = [
  { name: "GramSetu", status: "Completed — Excel-to-Portal Assistance" },
  { name: "Raksha Alert", status: "Completed — Emergency Safety Network" },
  { name: "B.Tech CSE @ GVPT", status: "In Progress — 2024–2027" },
];

export function About() {
  const pathRef = useRef<SVGPathElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);
    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "#about",
          start: "top 75%",
          end: "bottom 60%",
          scrub: 1,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      className="relative py-20 lg:py-28 bg-[var(--bg-primary)] border-b border-[var(--border)] overflow-hidden"
    >
      {/* Scroll-drawn Squiggle SVG */}
      <svg
        className="pointer-events-none absolute right-0 top-12 h-64 w-64 opacity-20 lg:h-96 lg:w-96"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <path
          ref={pathRef}
          d="M10,100 C40,20 80,180 110,90 C140,10 170,160 190,80"
          stroke="var(--accent)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Narrative + On the Bench */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              {t.about.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--ink)] sm:text-5xl leading-[1.05]">
              {t.about.heading}
            </h2>

            <div className="space-y-4 text-lg leading-relaxed text-[var(--text-secondary)] italic font-serif">
              <p>{t.about.p1}</p>
            </div>

            {/* On the bench right now */}
            <div className="border-t border-[var(--border)] pt-6 space-y-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                {t.about.benchTitle}
              </p>
              <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                {t.about.benchItems.map((item) => (
                  <div key={item.name} className="flex items-center justify-between py-2.5 text-xs">
                    <span className="font-semibold text-[var(--ink)]">{item.name}</span>
                    <span className="font-mono text-[11px] text-[var(--accent)]">{item.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right 3-Step Story */}
          <div className="lg:col-span-7 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
            {t.about.steps.map((step, idx) => (
              <motion.div
                key={step.index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="grid gap-4 py-8 sm:grid-cols-12 sm:items-baseline"
              >
                <div className="sm:col-span-3 flex items-center gap-2 font-mono text-xs font-bold text-[var(--accent)]">
                  <span>{step.index}</span>
                  <span>/</span>
                  <span>{step.label}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[var(--ink)] sm:col-span-4">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:col-span-5">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
