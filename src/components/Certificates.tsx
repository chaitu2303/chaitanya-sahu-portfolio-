"use client";

import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Award, Download, Eye, X, ChevronLeft, ChevronRight, Layers, Play } from "lucide-react";
import {
  CERTIFICATES_LIBRARY,
  CERTIFICATE_CATEGORIES,
  CertificateCategory,
  CertificateEntry,
} from "@/data/certificates-library";
import { useLanguage } from "@/context/LanguageContext";

export function Certificates() {
  const { t } = useLanguage();
  const [category, setCategory] = useState<CertificateCategory>("All");
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"deck" | "strip">("deck");
  const [previewCert, setPreviewCert] = useState<CertificateEntry | null>(null);

  const allVisible = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = CERTIFICATES_LIBRARY.filter((c) => {
      const matchesCat = category === "All" || c.category === category;
      const matchesSearch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.skills.some((s) => s.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });

    const dated = filtered
      .filter((c) => c.issueDate !== null)
      .sort((a, b) => (b.issueDate || "").localeCompare(a.issueDate || ""));

    const undated = filtered.filter((c) => c.issueDate === null);
    return [...dated, ...undated];
  }, [category, search]);

  useEffect(() => {
    setActiveIndex(0);
  }, [category, search]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (previewCert) {
        if (e.key === "Escape") setPreviewCert(null);
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          const idx = allVisible.findIndex((c) => c.id === previewCert.id);
          if (idx === -1) return;
          const nextIdx =
            e.key === "ArrowRight"
              ? (idx + 1) % allVisible.length
              : (idx - 1 + allVisible.length) % allVisible.length;
          setPreviewCert(allVisible[nextIdx]);
        }
        return;
      }

      if (viewMode === "deck" && allVisible.length > 0) {
        if (e.key === "ArrowRight") {
          setActiveIndex((prev) => (prev + 1) % allVisible.length);
        } else if (e.key === "ArrowLeft") {
          setActiveIndex((prev) => (prev - 1 + allVisible.length) % allVisible.length);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [previewCert, allVisible, viewMode]);

  const prevCard = () => {
    if (allVisible.length === 0) return;
    setActiveIndex((prev) => (prev - 1 + allVisible.length) % allVisible.length);
  };

  const nextCard = () => {
    if (allVisible.length === 0) return;
    setActiveIndex((prev) => (prev + 1) % allVisible.length);
  };

  return (
    <section
      id="certifications"
      className="py-20 lg:py-28 bg-[var(--surface)] border-t border-[var(--border)] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              {t.certificates.eyebrow}
            </p>
            <h2 className="font-display text-3xl font-extrabold text-[var(--ink)] sm:text-5xl">
              {t.certificates.heading}
            </h2>
            <p className="text-base text-[var(--text-secondary)]">
              {t.certificates.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Deck / Auto Strip Toggle */}
            <div className="inline-flex rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)] p-1">
              <button
                type="button"
                onClick={() => setViewMode("deck")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
                  viewMode === "deck" ? "bg-[var(--accent)] text-white" : "text-[var(--text-secondary)]"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                {t.certificates.browseDeck}
              </button>
              <button
                type="button"
                onClick={() => setViewMode("strip")}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
                  viewMode === "strip" ? "bg-[var(--accent)] text-white" : "text-[var(--text-secondary)]"
                }`}
              >
                <Play className="h-3.5 w-3.5" />
                {t.certificates.autoStrip}
              </button>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t.certificates.searchPlaceholder}
                className="w-full rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)] py-2 pl-10 pr-4 text-sm text-[var(--ink)] outline-none transition focus:border-[var(--accent)]"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Pills with layoutId */}
        <div className="mb-10 flex flex-wrap gap-2">
          {CERTIFICATE_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  active ? "text-white" : "border border-[var(--border)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--ink)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="cert-filter-pill"
                    className="absolute inset-0 rounded-full bg-[var(--accent)] -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        {allVisible.length === 0 ? (
          <div className="border border-[var(--border)] bg-[var(--bg-primary)] p-12 text-center">
            <p className="text-sm text-[var(--text-muted)]">{t.certificates.noResults}</p>
          </div>
        ) : viewMode === "deck" ? (
          /* Swipeable Coverflow Deck */
          <div className="relative py-6">
            <div className="relative mx-auto flex h-[320px] max-w-4xl items-center justify-center [perspective:1200px]">
              {allVisible.map((cert, idx) => {
                const offset = idx - activeIndex;
                const absOffset = Math.abs(offset);
                if (absOffset > 2) return null;

                const isCenter = offset === 0;
                return (
                  <motion.div
                    key={cert.id}
                    drag={isCenter ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.25}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -50) nextCard();
                      else if (info.offset.x > 50) prevCard();
                    }}
                    animate={{
                      x: offset * 240,
                      scale: isCenter ? 1 : 0.84 - absOffset * 0.05,
                      rotateY: offset * -14,
                      opacity: isCenter ? 1 : 0.55 - absOffset * 0.15,
                      zIndex: 10 - absOffset,
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 24 }}
                    onClick={() => {
                      if (isCenter) setPreviewCert(cert);
                      else setActiveIndex(idx);
                    }}
                    className={`absolute w-[290px] sm:w-[340px] cursor-pointer border bg-[var(--bg-primary)] p-6 shadow-xl ${
                      isCenter ? "border-[var(--accent)]" : "border-[var(--border)]"
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[var(--surface-muted)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
                        {cert.achievementType}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {cert.displayDate}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[var(--ink)] leading-snug line-clamp-2">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)]">
                      <Award className="h-3.5 w-3.5 text-[var(--accent)]" />
                      {cert.issuer}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {cert.skills.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-secondary)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent)]">
                        <Eye className="h-3.5 w-3.5" />
                        {t.certificates.preview}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {idx + 1} / {allVisible.length}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Deck Controls */}
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={prevCard}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                aria-label="Previous certificate"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {activeIndex + 1} / {allVisible.length}
              </span>
              <button
                type="button"
                onClick={nextCard}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                aria-label="Next certificate"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Auto Strip Marquee Mode */
          <div className="overflow-hidden py-4">
            <div className="animate-marquee flex gap-5">
              {[...allVisible, ...allVisible].map((cert, i) => (
                <button
                  key={`${cert.id}-${i}`}
                  type="button"
                  onClick={() => setPreviewCert(cert)}
                  className="w-[290px] shrink-0 text-left border border-[var(--border)] bg-[var(--bg-primary)] p-5 transition hover:border-[var(--accent)]"
                >
                  <div className="mb-2 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-[var(--accent)] font-semibold">{cert.achievementType}</span>
                    <span className="text-[var(--text-muted)]">{cert.displayDate}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[var(--ink)] truncate">
                    {cert.title}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)] truncate">{cert.issuer}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
            onClick={() => setPreviewCert(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[85vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3.5">
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--ink)]">
                    {previewCert.title}
                  </h3>
                  <p className="text-xs text-[var(--text-muted)]">
                    {previewCert.issuer} • {previewCert.displayDate}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const idx = allVisible.findIndex((c) => c.id === previewCert.id);
                      if (idx !== -1) setPreviewCert(allVisible[(idx - 1 + allVisible.length) % allVisible.length]);
                    }}
                    className="rounded-full border border-[var(--border)] p-1.5 text-[var(--ink)] hover:border-[var(--accent)]"
                    aria-label="Previous certificate"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = allVisible.findIndex((c) => c.id === previewCert.id);
                      if (idx !== -1) setPreviewCert(allVisible[(idx + 1) % allVisible.length]);
                    }}
                    className="rounded-full border border-[var(--border)] p-1.5 text-[var(--ink)] hover:border-[var(--accent)]"
                    aria-label="Next certificate"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <a
                    href={previewCert.fileUrl}
                    download
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[var(--ink)]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    {t.certificates.download}
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    className="rounded-full p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-secondary)]"
                    aria-label="Close preview"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-[var(--bg-secondary)] p-2 sm:p-4 overflow-auto flex items-center justify-center">
                {previewCert.fileType === "image" ? (
                  <img
                    src={previewCert.fileUrl}
                    alt={previewCert.title}
                    className="max-h-full max-w-full rounded-lg object-contain shadow-md"
                  />
                ) : (
                  <iframe
                    src={previewCert.fileUrl}
                    title={previewCert.title}
                    className="h-full w-full rounded-lg border border-[var(--border)] bg-white"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
