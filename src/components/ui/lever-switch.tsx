"use client";

import React from "react";
import { Sun, Moon } from "lucide-react";

interface LeverSwitchProps {
  checked: boolean;
  onChange: () => void;
  className?: string;
  label?: string;
}

export function LeverSwitch({
  checked,
  onChange,
  className = "",
  label = "Toggle dark mode",
}: LeverSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`group relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)] p-1 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${className}`}
    >
      {/* Track icons */}
      <Sun
        className={`absolute left-1.5 h-3.5 w-3.5 transition-opacity duration-200 ${
          checked ? "opacity-30 text-slate-400" : "opacity-100 text-amber-500"
        }`}
      />
      <Moon
        className={`absolute right-1.5 h-3.5 w-3.5 transition-opacity duration-200 ${
          checked ? "opacity-100 text-[#3B82F6]" : "opacity-30 text-slate-400"
        }`}
      />

      {/* Sliding Lever Knob */}
      <span
        className={`pointer-events-none relative z-10 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--ink)] shadow-md transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          checked ? "translate-x-6" : "translate-x-0"
        }`}
      >
        <span className="h-2 w-0.5 rounded-full bg-[var(--surface)] opacity-80" />
      </span>
    </button>
  );
}
