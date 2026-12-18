"use client";

import { ArrowUp } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();
  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
      <footer className="border-t border-[var(--border)] bg-[var(--bg-primary)] pt-16 pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
                {PROFILE.location}
              </p>
              <p className="font-display text-5xl font-extrabold tracking-[-0.05em] text-[var(--ink)] sm:text-7xl lg:text-8xl leading-none">
                CHAITANYA<span className="text-[var(--accent)]">.</span>
              </p>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 self-start sm:self-end border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              aria-label="Back to top"
            >
              {t.footer.backToTop}
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-muted)]">
            <span>© {new Date().getFullYear()} {PROFILE.fullName}. {t.footer.rights}</span>
            <span className="font-mono text-[11px]">
              {t.footer.tip}
            </span>
          </div>
        </div>
      </footer>

      {/* Gradual Bottom Blur Overlay */}
      <div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-14 backdrop-blur-md gradual-bottom-blur"
        aria-hidden="true"
      />
    </>
  );
}
