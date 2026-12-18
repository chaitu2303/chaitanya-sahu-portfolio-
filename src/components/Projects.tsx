"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Smartphone, FileText, ArrowUpRight, X, CheckCircle2 } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

const RAKSHA_SCREENSHOTS = [
  { src: "/RakshaAlert/Screenshot_2026-12-18-17-03-02-07_26d874c4d5f0b5722db5c9bd9b5e4804.jpg", label: "Login Page" },
  { src: "/RakshaAlert/Screenshot_2026-12-18-17-03-50-23_26d874c4d5f0b5722db5c9bd9b5e4804.jpg", label: "Citizen View (EN)" },
  { src: "/RakshaAlert/Screenshot_2026-12-18-17-03-54-06_26d874c4d5f0b5722db5c9bd9b5e4804.jpg", label: "Citizen View (HI)" },
  { src: "/RakshaAlert/Screenshot_2026-12-18-17-03-59-27_26d874c4d5f0b5722db5c9bd9b5e4804.jpg", label: "Citizen View (TE)" },
  { src: "/RakshaAlert/Screenshot_2026-12-18-17-04-06-86_26d874c4d5f0b5722db5c9bd9b5e4804.jpg", label: "Active Alerts Feed" },
  { src: "/RakshaAlert/Screenshot_2026-12-18-17-04-12-32_26d874c4d5f0b5722db5c9bd9b5e4804.jpg", label: "Report Case" },
  { src: "/RakshaAlert/Screenshot_2026-12-18-17-04-16-32_26d874c4d5f0b5722db5c9bd9b5e4804.jpg", label: "Report Sighting" },
  { src: "/RakshaAlert/Screenshot_2026-12-18-17-04-20-33_26d874c4d5f0b5722db5c9bd9b5e4804.jpg", label: "AI Safety Assistant" },
  { src: "/RakshaAlert/Screenshot_2026-12-18-17-04-30-41_26d874c4d5f0b5722db5c9bd9b5e4804.jpg", label: "Operations Map" },
  { src: "/RakshaAlert/Screenshot_2026-12-18-17-04-40-16_26d874c4d5f0b5722db5c9bd9b5e4804.jpg", label: "User Profile" },
  { src: "/RakshaAlert/Screenshot_2026-12-18-16-51-47-70_26d874c4d5f0b5722db5c9bd9b5e4804.jpg", label: "Admin Panel" },
  { src: "/RakshaAlert/Screenshot_2026-12-18-16-51-55-59_26d874c4d5f0b5722db5c9bd9b5e4804.jpg", label: "Active Alert Details" },
  { src: "/RakshaAlert/Screenshot_2026-12-18-16-52-23-27_26d874c4d5f0b5722db5c9bd9b5e4804.jpg", label: "Chat Page" },
  { src: "/RakshaAlert/Screenshot_2026-12-18-16-52-30-29_26d874c4d5f0b5722db5c9bd9b5e4804.jpg", label: "Monitoring Dashboard" },
  { src: "/RakshaAlert/Screenshot_2026-12-18-16-52-39-42_26d874c4d5f0b5722db5c9bd9b5e4804.jpg", label: "Safety Map" },
];

export function Projects() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { t } = useLanguage();

  const activeProject = t.projects.items.find((p) => p.id === selectedId) || null;
  const activeMeta = PROJECTS.find((p) => p.id === selectedId) || null;

  useEffect(() => {
    if (!selectedId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedId]);

  return (
    <section id="projects" className="py-20 lg:py-28 bg-[var(--surface)] border-b border-[var(--border)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6 space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              {t.projects.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[var(--ink)] sm:text-5xl">
              {t.projects.heading}
            </h2>
          </div>
          <p className="lg:col-span-6 text-base text-[var(--text-secondary)]">
            {t.projects.subtitle}
          </p>
        </div>

        {/* Editorial Showcase Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {t.projects.items.map((project, idx) => {
            const meta = PROJECTS.find((p) => p.id === project.id) || PROJECTS[idx];
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-primary)] p-6 sm:p-8 transition-all duration-300 hover:border-[var(--accent)]/50 hover:shadow-[0_18px_40px_-15px_rgba(29,104,238,0.14)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-muted)] font-display text-base font-extrabold text-[var(--accent)]">
                      {meta.number}
                    </span>
                    <span className="rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                      {project.status}
                    </span>
                  </div>

                  <p className="font-mono text-xs text-[var(--text-muted)] mb-1">{project.category}</p>
                  <h3 className="font-display text-2xl font-extrabold text-[var(--ink)] sm:text-3xl group-hover:text-[var(--accent)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-[var(--text-secondary)] mt-1">
                    {project.tagline}
                  </p>

                  <div className="mt-5 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-2.5">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        {t.projects.problem}:{" "}
                      </span>
                      <span className="text-xs sm:text-sm text-[var(--text-secondary)]">
                        {project.problem}
                      </span>
                    </div>
                    <div className="border-t border-[var(--border)] pt-2.5">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
                        {t.projects.solution}:{" "}
                      </span>
                      <span className="text-xs sm:text-sm text-[var(--text-secondary)]">
                        {project.solution}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {meta.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedId(project.id)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 font-mono text-xs font-semibold text-white transition hover:bg-[var(--ink)]"
                  >
                    <span>{t.projects.openCase}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Case Study Modal / Drawer */}
      <AnimatePresence>
        {activeProject && activeMeta && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
            onClick={() => setSelectedId(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-4">
                <div>
                  <span className="font-mono text-xs font-bold text-[var(--accent)]">
                    {activeMeta.number} // {activeProject.category}
                  </span>
                  <h3 className="font-display text-2xl font-extrabold text-[var(--ink)]">
                    {activeProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="rounded-full border border-[var(--border)] p-2 text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--ink)]"
                  aria-label="Close case study"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="overflow-y-auto p-6 space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)] mb-3">
                      {t.projects.archFlow}
                    </p>
                    <div className="space-y-2">
                      {activeMeta.architecture.map((step, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--text-secondary)]"
                        >
                          <span className="text-[var(--accent)] font-bold">0{i + 1}</span>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)] mb-3">
                      {t.projects.keyFeatures}
                    </p>
                    <ul className="space-y-2">
                      {activeProject.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {activeProject.id === "gramsetu" && (
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-5 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <FileText className="h-5 w-5 text-[var(--accent)]" />
                      <div>
                        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink)]">
                          {t.projects.reportTitle}
                        </p>
                        <p className="text-xs text-[var(--text-muted)]">
                          {t.projects.reportDesc}
                        </p>
                      </div>
                    </div>
                    <a
                      href="/certificates/GP Internship Report Chaitanya.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 font-mono text-xs font-semibold text-white hover:bg-[var(--ink)] transition"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      {t.projects.viewReport}
                    </a>
                  </div>
                )}

                {activeProject.id === "raksha-alert" && (
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-5">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Smartphone className="h-4 w-4 text-[var(--accent)]" />
                        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink)]">
                          {t.projects.rakshaGallery}
                        </p>
                      </div>
                      <a
                        href="/RakshaAlert/RakshaAlert_Report.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white transition"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        {t.projects.viewReport}
                      </a>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                      {RAKSHA_SCREENSHOTS.map((shot) => (
                        <a
                          key={shot.src}
                          href={shot.src}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] transition hover:border-[var(--accent)]"
                        >
                          <div className="aspect-[9/16] overflow-hidden">
                            <img
                              src={shot.src}
                              alt={shot.label}
                              loading="lazy"
                              className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                            />
                          </div>
                          <p className="p-2 text-center font-mono text-[10px] text-[var(--text-secondary)] truncate">
                            {shot.label}
                          </p>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
