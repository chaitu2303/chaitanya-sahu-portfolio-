"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Education() {
  const { t } = useLanguage();

  return (
    <section id="education" className="py-20 lg:py-28 bg-[var(--surface)] border-b border-[var(--border)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6 space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              {t.education.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[var(--ink)] sm:text-5xl">
              {t.education.heading}
            </h2>
          </div>
          <p className="lg:col-span-6 text-base text-[var(--text-secondary)]">
            {t.education.subtitle}
          </p>
        </div>

        {/* Interactive Vertical Spine Timeline */}
        <div className="relative pl-8 sm:pl-12 space-y-8 before:absolute before:left-3 sm:before:left-5 before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-[var(--accent)] before:via-[var(--accent)]/40 before:to-transparent">
          {t.education.items.map((edu, idx) => {
            const isPursuing = edu.id === "btech";
            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -3 }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  className={`absolute -left-8 sm:-left-12 top-6 flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center rounded-full border-2 border-[var(--surface)] shadow-md ${
                    isPursuing
                      ? "bg-[var(--accent)] text-white"
                      : "bg-[var(--bg-primary)] text-[var(--accent)] border-[var(--accent)]/40"
                  }`}
                >
                  <GraduationCap className="h-3.5 w-3.5" />
                </span>

                {/* Elevated Bento Card */}
                <div
                  className={`rounded-2xl border p-6 sm:p-7 transition-all duration-300 ${
                    isPursuing
                      ? "border-[var(--accent)]/40 bg-[var(--bg-primary)] shadow-[0_12px_36px_-12px_rgba(29,104,238,0.16)]"
                      : "border-[var(--border)] bg-[var(--bg-primary)] hover:border-[var(--accent)]/35 hover:shadow-md"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <span className="font-mono text-xs font-bold text-[var(--accent)] bg-[var(--surface-muted)] px-3 py-1 rounded-full">
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--text-secondary)]">
                      {isPursuing && (
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      )}
                      {edu.status}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-[var(--ink)] sm:text-2xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[var(--text-secondary)]">
                    {edu.institution}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">{edu.board}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)] px-3 py-1 font-mono text-xs font-bold text-[var(--ink)]">
                      <Award className="h-3.5 w-3.5 text-[var(--accent)]" />
                      {edu.score}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {edu.division}
                    </span>
                  </div>

                  <ul className="mt-3 space-y-1.5">
                    {edu.highlights.map((h, i) => (
                      <li key={i} className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                        — {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
