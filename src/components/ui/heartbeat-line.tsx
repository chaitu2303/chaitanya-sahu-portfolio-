"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

/**
 * HEARTBEAT LINE — The Signature Element
 *
 * A continuously-animated SVG polyline whose "pulse spike" encodes the
 * word "CODE" in morse code (–·–· / –––  / –··  / ·). This appears only
 * in the Hero section. On desktop, the pulse spike follows the user's
 * cursor horizontally across the line.
 *
 * prefers-reduced-motion: renders as a static decorative line, no animation.
 */

// Morse for "CODE": –·–·  –––  –··  ·
// Encoded as SVG polyline points relative to a 0-based Y axis
// Baseline: y=20, spike up to y=-10, down to y=40
const buildMorsePath = (width: number): string => {
  const h = 20; // baseline y
  const pts: [number, number][] = [];

  // Helper to add a dash (long spike) or dot (short spike) segment
  let x = 0;
  const unit = 8;
  const gap = 6;
  const charGap = 24;

  const addDot = () => {
    pts.push([x, h], [x + unit, h], [x + unit * 1.5, h - 14], [x + unit * 2, h], [x + unit * 2 + gap, h]);
    x += unit * 2 + gap * 2;
  };
  const addDash = () => {
    pts.push([x, h], [x + unit, h - 24], [x + unit * 3, h - 24], [x + unit * 4, h], [x + unit * 4 + gap, h]);
    x += unit * 4 + gap * 2;
  };
  const addCharGap = () => { x += charGap; };

  // C = –·–·
  addDash(); addDot(); addDash(); addDot(); addCharGap();
  // O = –––
  addDash(); addDash(); addDash(); addCharGap();
  // D = –··
  addDash(); addDot(); addDot(); addCharGap();
  // E = ·
  addDot();

  // Build baseline extensions to fill full width
  const patternWidth = x;
  const fullPoints: [number, number][] = [];

  // Left baseline
  fullPoints.push([0, h]);

  // Centered pattern
  const startX = (width - patternWidth) / 2;
  for (const [px, py] of pts) {
    fullPoints.push([startX + px, py]);
  }

  // Right baseline
  fullPoints.push([width, h]);

  return fullPoints.map(([px, py]) => `${px},${py}`).join(" ");
};

export function HeartbeatLine({ className = "" }: { className?: string }) {
  const shouldReduceMotion = useReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const polyRef = useRef<SVGPolylineElement>(null);
  const [svgWidth, setSvgWidth] = useState(1200);
  const [points, setPoints] = useState("");
  const [pathLength, setPathLength] = useState(1200);

  const mouseX = useMotionValue(0.5); // 0–1 normalised
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const [offsetX, setOffsetX] = useState(0);

  useEffect(() => {
    const update = () => {
      if (svgRef.current) {
        const w = svgRef.current.getBoundingClientRect().width;
        setSvgWidth(w);
        setPoints(buildMorsePath(w));
      }
    };
    update();
    const ro = new ResizeObserver(update);
    if (svgRef.current) ro.observe(svgRef.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (polyRef.current) {
      setPathLength(polyRef.current.getTotalLength() || 1200);
    }
  }, [points]);

  // Cursor tracking — shift the pattern horizontally
  useEffect(() => {
    if (shouldReduceMotion) return;
    const unsubscribe = springX.on("change", (v) => {
      setOffsetX((v - 0.5) * 80); // ±40px shift
    });
    return unsubscribe;
  }, [springX, shouldReduceMotion]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (shouldReduceMotion) return;
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
  };

  if (shouldReduceMotion) {
    return (
      <div className={`w-full overflow-hidden ${className}`} aria-hidden="true">
        <svg
          width="100%"
          height="40"
          viewBox={`0 0 ${svgWidth} 40`}
          preserveAspectRatio="xMidYMid meet"
        >
          <polyline
            points={points}
            fill="none"
            stroke="rgba(61,127,255,0.3)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`w-full overflow-hidden ${className}`}
      aria-hidden="true"
      onMouseMove={handleMouseMove}
    >
      <svg
        ref={svgRef}
        width="100%"
        height="40"
        viewBox={`0 0 ${svgWidth} 40`}
        preserveAspectRatio="xMidYMid meet"
        style={{ overflow: "visible" }}
      >
        {/* Glow layer — slightly blurred, wider stroke */}
        <motion.polyline
          ref={polyRef}
          points={points}
          fill="none"
          stroke="rgba(61,127,255,0.25)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#hb-blur)"
          style={{ x: offsetX }}
          initial={{ strokeDasharray: pathLength, strokeDashoffset: pathLength }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ duration: 2.4, ease: "easeInOut", delay: 0.8 }}
        />

        {/* Sharp line layer */}
        <motion.polyline
          points={points}
          fill="none"
          stroke="rgba(61,127,255,0.65)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ x: offsetX }}
          initial={{ strokeDasharray: pathLength, strokeDashoffset: pathLength }}
          animate={{
            strokeDashoffset: 0,
            opacity: [0.65, 0.9, 0.65],
          }}
          transition={{
            strokeDashoffset: { duration: 2.4, ease: "easeInOut", delay: 0.8 },
            opacity: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: 3.2 },
          }}
        />

        {/* Warm accent dot that travels along the line */}
        <motion.circle
          r="3"
          fill="var(--warm-accent)"
          style={{ x: offsetX }}
          initial={{ opacity: 0 }}
          animate={{
            cx: [0, svgWidth],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            cx: { duration: 4, ease: "easeInOut", repeat: Infinity, delay: 3.5 },
            opacity: { duration: 4, ease: "easeInOut", repeat: Infinity, delay: 3.5 },
          }}
          cy={20}
        />

        <defs>
          <filter id="hb-blur" x="-5%" y="-50%" width="110%" height="200%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
      </svg>
    </div>
  );
}
