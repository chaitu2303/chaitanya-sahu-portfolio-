"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  strength?: number; // pixel pull distance, default 20
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  "aria-label"?: string;
  style?: React.CSSProperties;
}

/**
 * MagneticButton — wraps any button content with a cursor-magnetic pull effect.
 * On hover, the button element gently moves toward the cursor.
 * prefers-reduced-motion: falls back to a simple scale press state only.
 */
export function MagneticButton({
  children,
  className = "",
  strength = 20,
  onClick,
  type = "button",
  disabled,
  "aria-label": ariaLabel,
  style,
}: MagneticButtonProps) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15 });
  const springY = useSpring(y, { stiffness: 200, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (shouldReduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distX = (e.clientX - centerX) / rect.width;
    const distY = (e.clientY - centerY) / rect.height;
    x.set(distX * strength);
    y.set(distY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  if (shouldReduceMotion) {
    return (
      <motion.button
        type={type}
        className={className}
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
        style={style}
        whileTap={{ scale: 0.97 }}
      >
        {children}
      </motion.button>
    );
  }

  return (
    <motion.button
      ref={ref}
      type={type}
      className={className}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      style={{ ...style, x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.95 }}
      animate={isHovered ? { scale: 1.04 } : { scale: 1 }}
      transition={{ scale: { type: "spring", stiffness: 300, damping: 20 } }}
    >
      {children}
    </motion.button>
  );
}
