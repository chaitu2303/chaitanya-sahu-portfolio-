"use client";

import { useState, useEffect } from "react";
import gsap from "gsap";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { HorizontalStatement } from "@/components/HorizontalStatement";
import { Education } from "@/components/Education";
import { TechStack } from "@/components/TechStack";
import { ToolkitKeyboard } from "@/components/ToolkitKeyboard";
import { ProcessJourney } from "@/components/ProcessJourney";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Certificates } from "@/components/Certificates";
import { Roadmap } from "@/components/Roadmap";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Splash } from "@/components/Splash";
import { SmoothScroll } from "@/components/SmoothScroll";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = [
      "home",
      "about",
      "education",
      "skills",
      "projects",
      "experience",
      "certifications",
      "roadmap",
      "contact",
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Space / R Easter Egg: assemble sections with GSAP stagger
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const triggerAssemble = () => {
      const els = document.querySelectorAll("main > section");
      gsap.fromTo(
        els,
        {
          y: () => (Math.random() - 0.5) * 60,
          x: () => (Math.random() - 0.5) * 40,
          opacity: 0.35,
        },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.code === "Space" || e.key.toLowerCase() === "r") {
        if (e.code === "Space") e.preventDefault();
        triggerAssemble();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--ink)] relative selection:bg-[var(--accent)] selection:text-white">
      <Splash />
      <ScrollProgress />

      <Navbar activeSection={activeSection} />

      <SmoothScroll>
        <main className="relative z-10">
          <Hero />
          <About />
          <div>
            <HorizontalStatement />
          </div>
          <Education />
          <TechStack />
          <ToolkitKeyboard />
          <Projects />
          <div>
            <ProcessJourney />
          </div>
          <Experience />
          <Certificates />
          <Roadmap />
          <Contact />
        </main>
      </SmoothScroll>

      <Footer />
    </div>
  );
}
