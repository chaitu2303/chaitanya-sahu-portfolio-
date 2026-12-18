"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAMES = [
  "Chaitanya Kumar Sahu",
  "చైతన్య కుమార్ సాహు",
  "चैतन्य कुमार साहू",
];

export function Splash() {
  const [visible, setVisible] = useState(false);
  const [nameIndex, setNameIndex] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || sessionStorage.getItem("cks_splash_seen")) {
      return;
    }

    setVisible(true);
    document.body.style.overflow = "hidden";

    const nameTimer = setInterval(() => {
      setNameIndex((prev) => (prev + 1) % NAMES.length);
    }, 450);

    const countTimer = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(countTimer);
          return 100;
        }
        return prev + 5;
      });
    }, 55);

    const hideTimer = setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
      sessionStorage.setItem("cks_splash_seen", "1");
      clearInterval(nameTimer);
      clearInterval(countTimer);
    }, 1450);

    return () => {
      clearInterval(nameTimer);
      clearInterval(countTimer);
      clearTimeout(hideTimer);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#0B1120] px-6 py-10 text-white sm:px-12"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
            <span>CKS // Portfolio</span>
            <span>Visakhapatnam, IN</span>
          </div>

          <div className="flex flex-col items-center justify-center text-center">
            <motion.p
              key={nameIndex}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl"
            >
              {NAMES[nameIndex]}
            </motion.p>
          </div>

          <div className="flex items-end justify-between border-t border-white/10 pt-6">
            <span className="font-mono text-xs text-slate-400">Loading experience</span>
            <span className="font-display text-4xl font-extrabold tabular-nums text-[#3B82F6] sm:text-6xl">
              {count.toString().padStart(2, "0")}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
