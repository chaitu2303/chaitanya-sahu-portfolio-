"use client";
import React from "react";

/**
 * BlueprintGrid — the "engineering paper" background.
 * A subtle dot-grid implemented in pure CSS via body::before in globals.css.
 * This component adds the deep radial vignette that focuses attention center-screen.
 */
export const BlueprintGrid = () => (
  <div
    aria-hidden="true"
    className="fixed inset-0 z-0 pointer-events-none"
    style={{
      background: `
        radial-gradient(ellipse 80% 60% at 50% -5%, rgba(61,127,255,0.08) 0%, transparent 65%),
        radial-gradient(ellipse 60% 40% at 80% 100%, rgba(240,165,0,0.04) 0%, transparent 60%)
      `,
    }}
  />
);

/**
 * RadialGlowBackground — root layout wrapper.
 * Provides the dark base, the blueprint grid, and the content z-layer.
 */
export const RadialGlowBackground = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <div
      className="min-h-screen w-full relative overflow-hidden"
      style={{ backgroundColor: "var(--ink)" }}
    >
      <BlueprintGrid />

      {/* Page Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};
