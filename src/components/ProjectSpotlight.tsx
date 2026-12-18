"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import {
  ShieldAlert, CheckCircle2, Scale, Compass,
  Download, FileText, Smartphone, Activity,
} from "lucide-react";
import { STATS_EVENTS, trackEvent } from "@/lib/stats";
import { useRef, useState } from "react";

const challenges = [
  {
    title: "Network Congestion",
    desc: "Standard REST endpoints drop critical HTTP packets when mobile carrier channels are overwhelmed during local crises.",
  },
  {
    title: "Notification Delays",
    desc: "Generic push notifications lack high-priority delivery flags, causing vital minutes of delay.",
  },
  {
    title: "GPS Battery Drain",
    desc: "Continuous GPS polling drains battery reserves in 4 hours — leaving users isolated in critical zones.",
  },
];

const implementations = [
  {
    title: "Firebase Local Cache",
    desc: "Active incident data replicates locally. Updates fire instantly the millisecond connectivity re-establishes.",
  },
  {
    title: "SMS Failover Gateway",
    desc: "Fast2SMS API fires carrier-level SMS when FCM push is unavailable. Zero notification gap.",
  },
  {
    title: "Adaptive GPS Throttling",
    desc: "Custom polling module drops frequency when device is stationary — extending battery from 4h to 16h.",
  },
];

const tradeoffs = [
  {
    title: "Firebase RTDB vs Custom WebSockets",
    decision: "Chose Firebase Realtime Database.",
    rationale:
      "Slight vendor lock-in is acceptable for the superior automatic offline sync, high-availability replication, and seamless handshake during outages that Firebase provides vs. self-hosted Node/Socket.io.",
  },
  {
    title: "GPS Precision vs Battery Life",
    decision: "Dropped continuous polling for hybrid motion-threshold loop.",
    rationale:
      "Coordinate precision drops to ±5m when static, but battery uptime increases 4× — the correct trade-off for an emergency app where battery is critical.",
  },
];

export const ProjectSpotlight = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);
  const [openTradeoff, setOpenTradeoff] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Diagram nodes animate in based on scroll position
  const node1Opacity = useTransform(scrollYProgress, [0.1, 0.25], [0, 1]);
  const node2Opacity = useTransform(scrollYProgress, [0.2, 0.35], [0, 1]);
  const node3Opacity = useTransform(scrollYProgress, [0.3, 0.45], [0, 1]);
  const node4Opacity = useTransform(scrollYProgress, [0.4, 0.55], [0, 1]);
  const line1Opacity = useTransform(scrollYProgress, [0.25, 0.35], [0, 1]);
  const line2Opacity = useTransform(scrollYProgress, [0.35, 0.45], [0, 1]);
  const line3Opacity = useTransform(scrollYProgress, [0.45, 0.55], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="raksha-spotlight"
      className="section-padding container px-4 mx-auto max-w-7xl relative"
    >
      {/* Section Header */}
      <div className="mb-16 md:mb-20">
        <span className="section-label section-label-cool mb-5 inline-flex">
          <Smartphone className="w-3 h-3" aria-hidden="true" />
          Deep Case Study
        </span>
        <h2
          className="text-4xl md:text-5xl lg:text-6xl font-black mb-4"
          style={{
            fontFamily: "var(--font-bricolage)",
            letterSpacing: "-0.03em",
            lineHeight: 1.0,
          }}
        >
          Raksha —{" "}
          <span className="text-gradient-warm">Smart Safety</span>
          <br />
          Infrastructure
        </h2>
        <p className="text-sm max-w-xl" style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
          System analysis, architectural trade-offs, and custom synchronization protocols.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">

        {/* ── LEFT: System Analysis ─────────────────── */}
        <div className="lg:col-span-7 space-y-8">

          {/* Problem */}
          <div
            className="rounded-2xl p-8 md:p-10"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
            }}
          >
            <div className="flex items-center gap-3 mb-5 text-xs font-semibold uppercase tracking-widest" style={{ color: "#EF4444", fontFamily: "var(--font-mono)" }}>
              <ShieldAlert className="w-4 h-4 animate-pulse" aria-hidden="true" />
              The Bottleneck
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--text-secondary)" }}>
              Existing emergency systems rely on synchronous HTTP requests and flat API loops. During crises, mobile carrier channels congest — dropping critical packets. Continuous GPS tracking drains batteries in hours, isolating users exactly when they need help most.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {challenges.map((c, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl"
                  style={{ background: "rgba(239,68,68,0.04)", border: "1px solid rgba(239,68,68,0.1)" }}
                >
                  <h4 className="text-xs font-semibold mb-2" style={{ color: "var(--text-primary)", fontFamily: "var(--font-mono)" }}>{c.title}</h4>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Scroll-Driven Architecture Diagram */}
          <div
            ref={diagramRef}
            className="rounded-2xl p-8 md:p-10 overflow-hidden"
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
          >
            <div className="flex items-center gap-3 mb-6 text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--cool-accent)", fontFamily: "var(--font-mono)" }}>
              <Activity className="w-4 h-4" aria-hidden="true" />
              System Architecture — scroll to reveal
            </div>

            {/* Diagram */}
            <div className="relative w-full aspect-[16/8] bg-black/30 rounded-xl border p-4 flex items-center justify-center overflow-hidden" style={{ borderColor: "var(--border)" }}>
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 800 400"
                fill="none"
                aria-hidden="true"
              >
                {/* Lines between nodes */}
                <motion.path d="M 200 200 H 380" stroke="var(--cool-accent)" strokeWidth="1.5" strokeDasharray="6 4" opacity={0.3} style={{ opacity: line1Opacity }} />
                <motion.path d="M 420 200 H 600" stroke="var(--cool-accent)" strokeWidth="1.5" strokeDasharray="6 4" opacity={0.3} style={{ opacity: line2Opacity }} />
                <motion.path d="M 400 160 L 400 80 L 600 80" stroke="var(--warm-accent)" strokeWidth="1.5" strokeDasharray="6 4" opacity={0.3} style={{ opacity: line3Opacity }} />
                <motion.path d="M 400 240 L 400 320 L 600 320" stroke="var(--success)" strokeWidth="1.5" strokeDasharray="6 4" opacity={0.3} style={{ opacity: line3Opacity }} />

                {/* Animated dots */}
                <motion.circle r="4" fill="var(--cool-accent)"
                  animate={{ cx: [200, 380], cy: [200, 200] }}
                  transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                />
                <motion.circle r="4" fill="var(--warm-accent)"
                  animate={{ cx: [420, 600], cy: [200, 200] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "linear", delay: 0.5 }}
                />
              </svg>

              {/* Nodes */}
              <div className="absolute inset-0 flex items-center justify-between px-6 pointer-events-none">
                <motion.div style={{ opacity: node1Opacity }} className="text-center">
                  <div className="px-3 py-2 rounded-lg text-xs font-semibold" style={{ background: "var(--surface-2)", border: "1px solid var(--border)", color: "var(--cool-accent)", fontFamily: "var(--font-mono)" }}>
                    <div className="text-[0.6rem] mb-0.5" style={{ color: "var(--text-muted)" }}>CLIENT</div>
                    Mobile APK
                  </div>
                </motion.div>

                <motion.div style={{ opacity: node2Opacity }} className="text-center">
                  <div className="px-3 py-2 rounded-lg text-xs font-semibold relative" style={{ background: "var(--surface-2)", border: "1px solid rgba(61,127,255,0.4)", color: "var(--cool-accent)", fontFamily: "var(--font-mono)" }}>
                    <div className="absolute inset-0 rounded-lg border border-blue-400/20 animate-pulse" />
                    <div className="text-[0.6rem] mb-0.5" style={{ color: "var(--text-muted)" }}>CORE DB</div>
                    Firebase RTDB
                    <div className="text-[0.55rem] mt-0.5" style={{ color: "var(--success)" }}>16ms sync</div>
                  </div>
                </motion.div>

                <motion.div style={{ opacity: node3Opacity }} className="text-center flex flex-col gap-2">
                  <div className="px-3 py-2 rounded-lg text-xs font-semibold" style={{ background: "var(--surface-2)", border: "1px solid rgba(240,165,0,0.3)", color: "var(--warm-accent)", fontFamily: "var(--font-mono)" }}>
                    <div className="text-[0.6rem] mb-0.5" style={{ color: "var(--text-muted)" }}>FALLBACK</div>
                    Fast2SMS
                  </div>
                  <div className="px-3 py-2 rounded-lg text-xs font-semibold" style={{ background: "var(--surface-2)", border: "1px solid rgba(34,197,94,0.3)", color: "var(--success)", fontFamily: "var(--font-mono)" }}>
                    <div className="text-[0.6rem] mb-0.5" style={{ color: "var(--text-muted)" }}>PRIMARY</div>
                    FCM Push
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Implementations */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
              {implementations.map((imp, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl"
                  style={{ background: "rgba(61,127,255,0.04)", border: "1px solid rgba(61,127,255,0.1)" }}
                >
                  <h4 className="text-xs font-semibold mb-2" style={{ color: "var(--text-primary)", fontFamily: "var(--font-mono)" }}>{imp.title}</h4>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>{imp.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT: Trade-offs + Assets ────────────── */}
        <div className="lg:col-span-5 space-y-6">

          {/* Trade-offs accordion */}
          <div className="rounded-2xl overflow-hidden" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
            <div className="p-6 pb-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "var(--warm-accent)", fontFamily: "var(--font-mono)" }}>
                <Scale className="w-4 h-4" aria-hidden="true" />
                Engineering Trade-offs
              </div>
            </div>
            {tradeoffs.map((t, idx) => (
              <div key={idx} style={{ borderTop: "1px solid var(--border)" }}>
                <button
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 transition-colors duration-200"
                  style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-primary)" }}
                  onClick={() => setOpenTradeoff(openTradeoff === idx ? null : idx)}
                  aria-expanded={openTradeoff === idx}
                >
                  <span className="text-sm font-semibold">{t.title}</span>
                  <motion.span
                    animate={{ rotate: openTradeoff === idx ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ color: "var(--text-muted)", flexShrink: 0 }}
                  >
                    ▾
                  </motion.span>
                </button>
                <AnimatePresenceWrapper isOpen={openTradeoff === idx}>
                  <div className="px-6 pb-5">
                    <p className="text-xs font-semibold mb-1.5" style={{ color: "var(--cool-accent)", fontFamily: "var(--font-mono)" }}>
                      Decision: {t.decision}
                    </p>
                    <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {t.rationale}
                    </p>
                  </div>
                </AnimatePresenceWrapper>
              </div>
            ))}
          </div>

          {/* Future Scaling */}
          <div
            className="rounded-2xl p-6"
            style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#A78BFA", fontFamily: "var(--font-mono)" }}>
              <Compass className="w-4 h-4" aria-hidden="true" />
              Future Scaling
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Next release: decentralized Bluetooth mesh arrays to broadcast alerts device-to-device when carrier networks fail. On-device ML to classify reports and optimize dispatch priority.
            </p>
          </div>

          {/* Downloads */}
          <div
            className="rounded-2xl p-6"
            style={{
              background: "linear-gradient(135deg, rgba(240,165,0,0.06) 0%, rgba(61,127,255,0.04) 100%)",
              border: "1px solid rgba(240,165,0,0.2)",
            }}
          >
            <h3 className="font-semibold mb-1 text-sm" style={{ color: "var(--text-primary)" }}>
              Project Assets
            </h3>
            <p className="text-xs mb-5" style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
              Report and deployable build
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="/certificates/chaitu.pdf"
                target="_blank"
                onClick={() => { trackEvent(STATS_EVENTS.RESUME_READ); trackEvent(STATS_EVENTS.INTERACTION); }}
                className="btn-primary text-sm"
                style={{ padding: "0.6rem 1.25rem", fontSize: "0.8rem" }}
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                Project Report
              </a>
              <a
                href="/certificates/Raksha%20Nox.apk"
                onClick={() => trackEvent(STATS_EVENTS.INTERACTION)}
                className="btn-secondary text-sm"
                style={{ padding: "0.6rem 1.25rem", fontSize: "0.8rem" }}
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Download APK
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Small helper for accordion animation
function AnimatePresenceWrapper({ isOpen, children }: { isOpen: boolean; children: React.ReactNode }) {
  return (
    <motion.div
      initial={false}
      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={{ overflow: "hidden" }}
    >
      {children}
    </motion.div>
  );
}
