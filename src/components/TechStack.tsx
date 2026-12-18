"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TECH_STACK } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

export function TechStack() {
  const [activeCategory, setActiveCategory] = useState<string>(TECH_STACK[0].category);
  const currentGroup = TECH_STACK.find((g) => g.category === activeCategory) || TECH_STACK[0];
  const { t } = useLanguage();

  const getCategoryLabel = (cat: string) =>
    t.skills.categories[cat as keyof typeof t.skills.categories] || cat;

  return (
    <section id="skills" className="py-20 lg:py-28 bg-[var(--bg-primary)] border-b border-[var(--border)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            {t.skills.eyebrow}
          </p>
          <h2 className="font-display text-3xl font-extrabold text-[var(--ink)] sm:text-5xl">
            {t.skills.heading}
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Left Category Switcher with layoutId pill */}
          <div className="lg:col-span-4 flex flex-col gap-2">
            {TECH_STACK.map((group, idx) => {
              const isSelected = group.category === activeCategory;
              return (
                <button
                  key={group.category}
                  type="button"
                  onClick={() => setActiveCategory(group.category)}
                  className={`relative flex items-center justify-between rounded-xl px-4 py-3.5 text-left transition ${
                    isSelected
                      ? "text-white"
                      : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--accent)]/40 hover:text-[var(--ink)]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-active-pill"
                      className="absolute inset-0 rounded-xl bg-[var(--accent)] -z-10 shadow-md"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span className="font-display text-base font-bold">{getCategoryLabel(group.category)}</span>
                  <span className="font-mono text-xs opacity-80">
                    0{idx + 1} · {group.items.length}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Staggered Animated Skill Grid */}
          <div className="lg:col-span-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-4 mb-6">
              <h3 className="font-display text-2xl font-bold text-[var(--ink)]">
                {getCategoryLabel(currentGroup.category)}
              </h3>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                {t.skills.verified}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentGroup.category}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-2 sm:grid-cols-3 gap-3.5"
              >
                {currentGroup.items.map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2, delay: i * 0.03 }}
                    whileHover={{ y: -2 }}
                    className="group flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-3.5 transition hover:border-[var(--accent)] hover:shadow-sm"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--surface-muted)] font-mono text-xs font-bold text-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white transition">
                      {item.slice(0, 2).toUpperCase()}
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-semibold text-[var(--ink)] truncate">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
