"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/context/LanguageContext";

export function HorizontalStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.to(track, {
        xPercent: -65,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          end: () => `+=${track.offsetWidth * 0.65}`,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--surface)] py-20 lg:py-28 text-[var(--ink)] border-b border-[var(--border)]"
      aria-label="Engineering Statement"
    >
      <div ref={trackRef} className="flex w-max items-center px-8 lg:px-16 will-change-transform">
        <p className="font-display text-[clamp(2.5rem,10vw,8.5rem)] font-extrabold lowercase leading-none tracking-[-0.04em] whitespace-nowrap">
          {t.statement.split("").map((char, i) => (
            <span
              key={i}
              className={char === "," || char === "." ? "text-[var(--accent)]" : ""}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
