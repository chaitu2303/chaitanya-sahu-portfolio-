"use client";

import { motion } from "framer-motion";
import { Trophy, ExternalLink, Compass } from "lucide-react";
import { ACHIEVEMENTS, ROADMAP_ITEMS } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

export function Roadmap() {
  const { t } = useLanguage();

  return (
    <section id="roadmap" className="py-20 lg:py-28 bg-[var(--bg-primary)] border-t border-[var(--border)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Hackathons & Achievements */}
        <div>
          <div className="mb-10 max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              {t.roadmap.achEyebrow}
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[var(--ink)] sm:text-4xl">
              {t.roadmap.achHeading}
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              {t.roadmap.achSubtitle}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {ACHIEVEMENTS.map((ach, idx) => (
              <motion.div
                key={ach.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex flex-col justify-between border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 bg-[var(--surface-muted)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent)]">
                      <Trophy className="h-3.5 w-3.5" />
                      {ach.type}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">{ach.date}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[var(--ink)]">
                    {ach.title}
                  </h3>
                  <p className="text-xs font-medium text-[var(--text-muted)] mt-0.5">{ach.event}</p>
                  <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">
                    {ach.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-[var(--border)] pt-3">
                  <a
                    href={ach.certificateFile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent)] hover:underline"
                  >
                    {t.roadmap.viewEvidence}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Learning Roadmap */}
        <div>
          <div className="mb-10 max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              {t.roadmap.roadEyebrow}
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[var(--ink)] sm:text-4xl">
              {t.roadmap.roadHeading}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {ROADMAP_ITEMS.map((block, idx) => (
              <motion.div
                key={block.phase}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <div className="mb-4 flex items-center gap-2">
                  <Compass className="h-4 w-4 text-[var(--accent)]" />
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
                    {block.phase}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--ink)] mb-3">
                  {block.title}
                </h3>
                <ul className="space-y-2">
                  {block.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
