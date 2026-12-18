"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download, Search, ArrowUpRight, Globe } from "lucide-react";
import { PROFILE, PROJECTS, EXPERIENCES } from "@/data/portfolio";
import { CERTIFICATES_LIBRARY } from "@/data/certificates-library";
import { useLanguage, Language, LANGUAGE_LABELS } from "@/context/LanguageContext";
import CinematicThemeSwitcher from "@/components/ui/cinematic-theme-switcher";

export function Navbar({ activeSection }: { activeSection: string }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  const { language, setLanguage, t } = useLanguage();

  const NAV_ITEMS = [
    { id: "home", label: t.nav.home },
    { id: "about", label: t.nav.about },
    { id: "education", label: t.nav.education },
    { id: "skills", label: t.nav.skills },
    { id: "projects", label: t.nav.projects },
    { id: "experience", label: t.nav.experience },
    { id: "certifications", label: t.nav.certificates },
    { id: "contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
        setLangOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const results: { title: string; type: string; href: string }[] = [];

    PROJECTS.forEach((p) => {
      if (p.title.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q) || p.stack.some((s) => s.toLowerCase().includes(q))) {
        results.push({ title: `${p.title} — ${p.tagline}`, type: "Project", href: "#projects" });
      }
    });
    EXPERIENCES.forEach((ex) => {
      if (ex.organization.toLowerCase().includes(q) || ex.role.toLowerCase().includes(q)) {
        results.push({ title: `${ex.role} @ ${ex.organization}`, type: "Experience", href: "#experience" });
      }
    });
    CERTIFICATES_LIBRARY.forEach((c) => {
      if (c.title.toLowerCase().includes(q) || c.issuer.toLowerCase().includes(q) || c.category.toLowerCase().includes(q)) {
        results.push({ title: `${c.title} (${c.issuer})`, type: "Certificate", href: "#certifications" });
      }
    });
    return results.slice(0, 8);
  }, [query]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[var(--surface)]/90 backdrop-blur-md border-b border-[var(--border)] shadow-xs"
            : "bg-[var(--surface)]/70 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 gap-2">
          <a
            href="#home"
            className="flex items-center gap-2 font-display text-xl font-extrabold tracking-tight text-[var(--ink)] shrink-0"
          >
            <span>CKS</span>
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
          </a>

          <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative px-2.5 py-1.5 text-xs font-semibold transition-colors rounded-full ${
                    isActive ? "text-[var(--accent)]" : "text-[var(--text-secondary)] hover:text-[var(--ink)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-[var(--surface-muted)] -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            {/* Language Switcher */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--accent)]"
                aria-label="Select language"
                aria-expanded={langOpen}
              >
                <Globe className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{LANGUAGE_LABELS[language]}</span>
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-36 overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-xl z-50"
                  >
                    {(Object.keys(LANGUAGE_LABELS) as Language[]).map((lang) => (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => {
                          setLanguage(lang);
                          setLangOpen(false);
                        }}
                        className={`flex w-full items-center justify-between px-3.5 py-2 text-xs font-medium transition ${
                          language === lang
                            ? "bg-[var(--surface-muted)] text-[var(--accent)] font-bold"
                            : "text-[var(--ink)] hover:bg-[var(--bg-secondary)]"
                        }`}
                      >
                        <span>{LANGUAGE_LABELS[lang]}</span>
                        <span className="font-mono text-[10px] uppercase opacity-60">{lang}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Cinematic Dark/Light Switch */}
            <CinematicThemeSwitcher />

            {/* Search */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              aria-label="Search portfolio"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden md:inline">{t.nav.search}</span>
            </button>

            {/* Let's Collaborate CTA */}
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-[var(--ink)]"
            >
              {t.nav.collaborate}
            </a>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] xl:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="border-b border-[var(--border)] bg-[var(--surface)] xl:hidden overflow-hidden"
            >
              <div className="flex flex-col gap-1 px-4 py-4">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                      activeSection === item.id
                        ? "bg-[var(--surface-muted)] text-[var(--accent)]"
                        : "text-[var(--ink)] hover:bg-[var(--bg-secondary)]"
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={PROFILE.resumeUrl}
                  download="Chaitanya_Sahu_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <Download className="h-4 w-4" />
                  {t.nav.resume}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-start justify-center bg-slate-900/50 px-4 pt-24 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3">
                <Search className="h-4 w-4 text-[var(--text-muted)]" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.certificates.searchPlaceholder}
                  className="w-full bg-transparent text-sm text-[var(--ink)] outline-none placeholder:text-[var(--text-muted)]"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="rounded-md px-2 py-1 text-xs text-[var(--text-muted)] hover:bg-[var(--bg-secondary)]"
                >
                  Esc
                </button>
              </div>
              <div className="max-h-72 overflow-y-auto p-2">
                {query.trim() === "" ? (
                  <p className="px-3 py-6 text-center text-xs text-[var(--text-muted)]">
                    Type to search across projects, internships, and certificates.
                  </p>
                ) : searchResults.length === 0 ? (
                  <p className="px-3 py-6 text-center text-xs text-[var(--text-muted)]">
                    No matching items found.
                  </p>
                ) : (
                  searchResults.map((res, idx) => (
                    <a
                      key={idx}
                      href={res.href}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition hover:bg-[var(--surface-muted)]"
                    >
                      <div>
                        <p className="font-medium text-[var(--ink)]">{res.title}</p>
                        <p className="font-mono text-[11px] text-[var(--accent)]">{res.type}</p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
                    </a>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
