"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Matter from "matter-js";
import { Mail, MapPin, Github, Linkedin, Send, Info, Copy, Check, RotateCcw, ArrowRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useLanguage } from "@/context/LanguageContext";

const BRIEF_TAGS = [
  "Web App",
  "Full-Stack",
  "FastAPI",
  "Next.js",
  "Cybersecurity",
  "VAPT Audit",
  "Dashboard",
  "Prototype",
];

const TIMELINES = ["Flexible", "2–4 Weeks", "1–3 Months"];

export function Contact() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState("");
  const [timeline, setTimeline] = useState("Flexible");
  const [message, setMessage] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [istTime, setIstTime] = useState("");
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateClock = () => {
      setIstTime(
        new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date())
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const container = sceneRef.current;
    if (!container) return;

    const engine = Matter.Engine.create();
    const width = container.clientWidth || 400;
    const height = 160;

    const ground = Matter.Bodies.rectangle(width / 2, height + 10, width, 20, { isStatic: true });
    const leftWall = Matter.Bodies.rectangle(-10, height / 2, 20, height, { isStatic: true });
    const rightWall = Matter.Bodies.rectangle(width + 10, height / 2, 20, height, { isStatic: true });
    Matter.Composite.add(engine.world, [ground, leftWall, rightWall]);

    const runner = Matter.Runner.create();
    Matter.Runner.run(runner, engine);

    return () => {
      Matter.Runner.stop(runner);
      Matter.Engine.clear(engine);
    };
  }, []);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => {
      const next = prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag];
      setProjectType(next.length > 0 ? next.join(", ") : "General Inquiry");
      return next;
    });
  };

  const clearTags = () => {
    setSelectedTags([]);
    setProjectType("General Inquiry");
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setStatus("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(t.contact.errRequired);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError(t.contact.errEmail);
      return;
    }

    setSending(true);
    const briefLine = selectedTags.length > 0 ? `Brief Scope: ${selectedTags.join(", ")}\n` : "";
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()} (${projectType})`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nProject Type: ${projectType}\nTimeline: ${timeline}\n${briefLine}\nMessage:\n${message.trim()}`
    );

    setTimeout(() => {
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setSending(false);
      setStatus(t.contact.statusSent);
    }, 250);
  };

  return (
    <section id="contact" className="relative py-20 lg:py-28 bg-[var(--surface)] overflow-hidden">
      {/* Subtle ambient blue glow */}
      <div
        className="pointer-events-none absolute -bottom-32 left-1/2 h-96 w-[600px] -translate-x-1/2 rounded-full bg-[var(--accent)]/8 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
            {t.contact.eyebrow}
          </p>
          <h2 className="font-display text-5xl font-extrabold tracking-[-0.05em] text-[var(--ink)] sm:text-7xl lg:text-8xl leading-[0.95]">
            {t.contact.heading1}{" "}
            <span className="bg-gradient-to-r from-[#1D68EE] via-[#3B82F6] to-[#1D68EE] bg-clip-text text-transparent">
              {t.contact.heading2}
            </span>
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Interactive Brief Configurator & Contact Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div ref={sceneRef} className="border border-[var(--border)] bg-[var(--bg-primary)] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {t.contact.scopeLabel}
                </p>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--accent)]">
                    {selectedTags.length} {t.contact.selected}
                  </span>
                  {selectedTags.length > 0 && (
                    <button
                      type="button"
                      onClick={clearTags}
                      className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--text-muted)] hover:text-[var(--ink)]"
                      aria-label="Clear selected scope"
                    >
                      <RotateCcw className="h-3 w-3" />
                      {t.contact.clear}
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {BRIEF_TAGS.map((tag) => {
                  const active = selectedTags.includes(tag);
                  return (
                    <motion.button
                      key={tag}
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleTag(tag)}
                      className={`px-3.5 py-1.5 font-mono text-xs font-semibold transition ${
                        active
                          ? "bg-[var(--accent)] text-white shadow-[0_4px_14px_-4px_rgba(29,104,238,0.5)]"
                          : "border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)]"
                      }`}
                    >
                      {tag}
                    </motion.button>
                  );
                })}
              </div>

              {/* Optional Timeline */}
              <div className="border-t border-[var(--border)] pt-3 space-y-2">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  {t.contact.timeline}
                </p>
                <div className="flex flex-wrap gap-2">
                  {TIMELINES.map((tl) => (
                    <button
                      key={tl}
                      type="button"
                      onClick={() => setTimeline(tl)}
                      className={`px-2.5 py-1 font-mono text-[11px] transition ${
                        timeline === tl
                          ? "bg-[var(--ink)] text-[var(--surface)] font-semibold"
                          : "border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:border-[var(--accent)]"
                      }`}
                    >
                      {tl}
                    </button>
                  ))}
                </div>
              </div>

              <p className="font-mono text-xs text-[var(--accent)] pt-1">
                {t.contact.yourBrief}: {selectedTags.length > 0 ? selectedTags.join(" + ") : "General Inquiry"} ({timeline})
              </p>
            </div>

            {/* Interactive Contact Cards */}
            <div className="space-y-3 border-t border-[var(--border)] pt-6">
              <div className="flex items-center justify-between border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 text-sm font-medium text-[var(--ink)] hover:text-[var(--accent)] truncate"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--accent)] hover:underline shrink-0 ml-2"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? t.contact.copied : t.contact.copy}
                </button>
              </div>

              <div className="flex items-center justify-between border border-[var(--border)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-secondary)]">
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{PROFILE.location}</span>
                </div>
                {istTime && (
                  <span className="font-mono text-[11px] text-[var(--accent)] shrink-0 ml-2">
                    {istTime} IST
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2.5 px-1 font-mono text-xs text-emerald-600">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{t.contact.availableNow}</span>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-1">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--border-strong)] px-4 py-2 font-mono text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--border-strong)] px-4 py-2 font-mono text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right: Premium Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[var(--border-strong)] bg-[var(--bg-primary)] p-6 sm:p-8 space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Chaitanya Sahu"
                    className="w-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--ink)] outline-none transition focus:border-[var(--accent)]"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--ink)] outline-none transition focus:border-[var(--accent)]"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-type" className="block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                  {t.contact.projectType}
                </label>
                <input
                  id="contact-type"
                  type="text"
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="w-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 font-mono text-xs text-[var(--ink)] outline-none transition focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink)] mb-1.5">
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.contact.messagePlaceholder}
                  className="w-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm text-[var(--ink)] outline-none transition focus:border-[var(--accent)]"
                  required
                />
              </div>

              <AnimatePresence>
                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs font-medium text-red-600"
                    role="alert"
                  >
                    {error}
                  </motion.p>
                )}
                {status && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-xs font-medium text-[var(--accent)]"
                    role="status"
                  >
                    {status}
                  </motion.p>
                )}
              </AnimatePresence>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
                <p className="inline-flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
                  <Info className="h-3.5 w-3.5" />
                  {t.contact.mailtoNote}
                </p>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={sending}
                  className="group inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#1D68EE] to-[#3B82F6] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_25px_-8px_rgba(29,104,238,0.5)] transition hover:opacity-95 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{sending ? t.contact.opening : t.contact.sendBtn}</span>
                </motion.button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
