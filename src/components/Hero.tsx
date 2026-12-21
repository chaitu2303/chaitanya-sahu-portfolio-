"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ArrowDown, Download, Github, Linkedin } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import Antigravity from "@/components/ui/Antigravity";
import { useLanguage } from "@/context/LanguageContext";

const ROLES = [
  "Full-Stack Developer",
  "Software Engineer",
  "Cybersecurity Enthusiast",
  "Problem Solver",
];

const MARQUEE_ITEMS = [
  "React",
  "Next.js",
  "TypeScript",
  "Python",
  "FastAPI",
  "Firebase",
  "Supabase",
  "OpenCV",
  "VAPT",
  "OWASP",
];

export function Hero() {
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const [roleIdx, setRoleIdx] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % ROLES.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const el = portraitWrapRef.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    const rxTo = gsap.quickTo(el, "rotateX", { duration: 0.5, ease: "power3.out" });
    const ryTo = gsap.quickTo(el, "rotateY", { duration: 0.5, ease: "power3.out" });

    const onMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const nx = e.clientX / innerWidth - 0.5;
      const ny = e.clientY / innerHeight - 0.5;
      xTo(nx * 14);
      yTo(ny * 10);
      rxTo(-ny * 10);
      ryTo(nx * 10);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section
      id="home"
      className="hero-cinematic relative min-h-screen pt-24 pb-0 bg-[var(--surface)] border-b border-[var(--border)] overflow-hidden flex flex-col justify-between"
    >
      {/* Interactive WebGL2 Antigravity Particle Field */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-45" aria-hidden="true">
        <Antigravity
          colors={["#1D68EE", "#3B82F6", "#0B1120"]}
          colorMode="flow"
          count={900}
          magnetRadius={18}
          ringRadius={16}
          particleSize={1}
          autoAnimate={true}
          clickRipple={true}
          lightMode={false}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-center">
        {/* Giant Ghost Wordmark */}
        <div className="relative">
          <div
            className="pointer-events-none select-none font-display text-[17vw] lg:text-[12.5rem] font-extrabold uppercase leading-none tracking-[-0.06em] bg-gradient-to-b from-[var(--ink)]/25 to-[var(--ink)]/[0.02] bg-clip-text text-transparent text-center"
            aria-hidden="true"
          >
            CHAITANYA
          </div>

          <div className="relative -mt-10 sm:-mt-16 lg:-mt-24 grid gap-10 lg:grid-cols-12 lg:gap-8 items-center pb-10">
            {/* Left Anchor: Animated Role + Bio + CTAs */}
            <div className="lg:col-span-4 space-y-5 order-2 lg:order-1">
              <div className="inline-block -rotate-2 border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent)]">
                {ROLES[roleIdx]}
              </div>

              <h1 className="font-display text-4xl font-extrabold tracking-[-0.04em] text-[var(--ink)] sm:text-5xl leading-[0.98]">
                Chaitanya
                <br />
                Kumar <span className="text-[var(--accent)]">Sahu.</span>
              </h1>

              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {t.hero.bio}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={PROFILE.resumeUrl}
                  download="Chaitanya_Sahu_Resume.pdf"
                  className="inline-flex items-center gap-2 bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[var(--ink)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  {t.hero.resume}
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] px-3.5 py-2.5 font-mono text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] px-3.5 py-2.5 font-mono text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Center Foreground: Seamless Depth Cut-Out Portrait with 3D Tilt */}
            <div className="lg:col-span-4 flex justify-center order-1 lg:order-2 [perspective:1000px]">
              <motion.div
                ref={portraitWrapRef}
                initial={{ opacity: 0, clipPath: "inset(12% 0% 12% 0%)" }}
                animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="group relative w-full max-w-[320px] will-change-transform [transform-style:preserve-3d]"
              >
                <div
                  className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-[var(--accent)]/15 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-70"
                  aria-hidden="true"
                />
                <div
                  className="relative aspect-[4/5] w-full overflow-hidden"
                  style={{
                    maskImage: "radial-gradient(ellipse 82% 86% at 50% 45%, black 60%, transparent 100%)",
                    WebkitMaskImage: "radial-gradient(ellipse 82% 86% at 50% 45%, black 60%, transparent 100%)",
                  }}
                >
                  <img
                    src={PROFILE.portraitUrl}
                    alt="Chaitanya Kumar Sahu"
                    className="h-full w-full object-cover object-top grayscale-[20%] contrast-[1.04] transition-all duration-500 group-hover:grayscale-0 group-hover:scale-[1.03]"
                  />
                  {/* Diagonal specular sheen on hover */}
                  <div
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-tr from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                    aria-hidden="true"
                  />
                </div>
              </motion.div>
            </div>

            {/* Right Anchor: Interactive Draggable Lanyard Card */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-end order-3">
              <div className="w-[2px] h-10 bg-gradient-to-b from-transparent to-[var(--border-strong)] hidden lg:block mr-28" />
              <motion.div
                drag
                dragConstraints={{ top: -18, bottom: 18, left: -18, right: 18 }}
                dragElastic={0.2}
                onDragEnd={() => {
                  if (window.__lenis) {
                    window.__lenis.scrollTo("#contact");
                  } else {
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                whileDrag={{ scale: 1.03, cursor: "grabbing" }}
                whileHover={{ y: -4 }}
                initial={{ rotate: 3, y: -16, opacity: 0 }}
                animate={{ rotate: 0, y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.25 }}
                className="w-full max-w-[260px] cursor-grab border border-[var(--border-strong)] bg-[var(--surface)] p-4 shadow-xl"
              >
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-2 mb-3 font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                  <span>DEVELOPER CARD</span>
                  <span>2026</span>
                </div>
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)] transition-transform duration-300 hover:scale-105">
                    <img
                      src="/profile-transparent.png"
                      alt="Chaitanya Kumar Sahu"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[var(--ink)] truncate">
                      Chaitanya Kumar Sahu
                    </p>
                    <p className="font-mono text-[10px] text-[var(--text-muted)] truncate">
                      chaitanyakumarsahu00@gmail.com
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1 mb-3">
                  {["React", "Next.js", "Python", "VAPT"].map((t) => (
                    <span
                      key={t}
                      className="border border-[var(--border)] bg-[var(--bg-primary)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 border-t border-[var(--border)] pt-2 font-mono text-[10px] text-emerald-600">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{t.hero.openForWork}</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll Cue */}
        <div className="pb-4 flex justify-center">
          <a
            href="#about"
            onClick={(e) => {
              if (window.__lenis) {
                e.preventDefault();
                window.__lenis.scrollTo("#about");
              }
            }}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] hover:text-[var(--accent)] transition"
          >
            <span>{t.hero.scrollCue}</span>
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </div>
      </div>

      {/* Infinite CSS Tech Marquee */}
      <div className="border-t border-[var(--border)] bg-[var(--bg-primary)] py-3 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((tech, i) => (
            <span key={i} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{tech}</span>
              <span className="text-[var(--accent)]">✳</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
