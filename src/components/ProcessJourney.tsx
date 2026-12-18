"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STEPS = [
  { num: "01", week: "Phase 01", title: "Discover", copy: "Audit requirements, user friction, and security surface.", deliverable: "Scope & Threat Model" },
  { num: "02", week: "Phase 02", title: "Direction", copy: "Define system architecture, data schema, and UX flow.", deliverable: "System Blueprint" },
  { num: "03", week: "Phase 03", title: "Design", copy: "Craft high-contrast editorial interfaces and responsive layouts.", deliverable: "UI & Prototype" },
  { num: "04", week: "Phase 04", title: "Build", copy: "Engineer full-stack TypeScript, React, and Python/FastAPI code.", deliverable: "Production Code" },
  { num: "05", week: "Phase 05", title: "Launch", copy: "Verify performance, accessibility, and OWASP security checks.", deliverable: "Verified Release" },
];

export function ProcessJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(1);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(STEPS.length, Math.max(1, Math.ceil(self.progress * STEPS.length)));
            setActiveStep(idx);
          },
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--surface)] border-b border-[var(--border)] py-20"
      aria-label="Process Journey"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-8 flex items-center justify-between">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
          Process // How we&apos;ll work together
        </p>
        <span className="font-mono text-xs font-bold text-[var(--ink)]">
          0{activeStep} / 0{STEPS.length}
        </span>
      </div>

      <div ref={trackRef} className="flex w-max items-stretch gap-8 px-4 sm:px-8 lg:px-16 will-change-transform">
        <div className="flex w-[80vw] sm:w-[420px] shrink-0 flex-col justify-center border border-[var(--border)] bg-[var(--bg-primary)] p-8">
          <h2 className="font-display text-4xl font-extrabold text-[var(--ink)] leading-tight">
            How we&apos;ll work together.
          </h2>
          <p className="mt-3 text-sm text-[var(--text-secondary)]">
            A structured, security-aware engineering process from discovery to verified launch.
          </p>
        </div>

        {STEPS.map((step) => (
          <div
            key={step.num}
            className="flex w-[80vw] sm:w-[360px] shrink-0 flex-col justify-between border border-[var(--border)] bg-[var(--bg-primary)] p-8"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs text-[var(--text-muted)]">{step.week}</span>
                <span className="font-display text-5xl font-extrabold text-[var(--accent)]/25">
                  {step.num}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[var(--ink)] mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {step.copy}
              </p>
            </div>

            <div className="mt-6 border-t border-[var(--border)] pt-4">
              <span className="border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--ink)]">
                {step.deliverable}
              </span>
            </div>
          </div>
        ))}

        <div className="flex w-[80vw] sm:w-[360px] shrink-0 flex-col justify-center border border-[var(--accent)] bg-[var(--accent)] p-8 text-white">
          <h3 className="font-display text-4xl font-extrabold leading-tight">
            Then we launch.
          </h3>
          <p className="mt-3 text-sm text-blue-100">
            Ready to ship reliable, production-grade software.
          </p>
        </div>
      </div>
    </section>
  );
}
