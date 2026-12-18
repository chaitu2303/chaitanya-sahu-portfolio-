"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { Sparkles, ShieldCheck, MapPin, QrCode, Send } from "lucide-react";

export const IdCard3D = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), {
    stiffness: 220,
    damping: 22,
  });

  const glareX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), {
    stiffness: 220,
    damping: 22,
  });
  const glareY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), {
    stiffness: 220,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  return (
    <div className="relative flex flex-col items-center perspective-[1200px]">
      {/* Lanyard Strap & Clip */}
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center -mb-3 z-20 pointer-events-none"
      >
        <div className="w-7 h-10 bg-gradient-to-b from-blue-600 to-indigo-700 rounded-t-md shadow-md border-x border-white/20" />
        <div className="w-10 h-4 rounded-full bg-slate-300 dark:bg-slate-700 border border-white/50 shadow-inner flex items-center justify-center">
          <div className="w-5 h-1.5 rounded-full bg-slate-500 dark:bg-slate-900" />
        </div>
      </motion.div>

      {/* 3D Interactive ID Card */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ scale: 1.03 }}
        transition={{ scale: { duration: 0.25 } }}
        className="relative w-[290px] sm:w-[325px] rounded-[2rem] p-3.5 glass-panel-elevated bg-white/80 dark:bg-slate-900/85 border border-white/90 dark:border-slate-700/80 shadow-2xl cursor-grab active:cursor-grabbing overflow-hidden"
      >
        {/* Holographic Glare Overlay */}
        <motion.div
          className="pointer-events-none absolute inset-0 z-30 opacity-0 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 0.35 : 0,
            background: `radial-gradient(circle at ${glareX.get()}% ${glareY.get()}%, rgba(255,255,255,0.85), transparent 60%)`,
          }}
        />

        {/* Card Header: ID Slot + Verified Badge */}
        <div className="relative z-10 flex items-center justify-between px-2 pt-1 pb-3">
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 rounded-lg bg-blue-600 flex items-center justify-center text-white font-black text-xs shadow">
              /
            </div>
            <span className="text-xs font-extrabold tracking-tight text-[var(--text-primary)]">
              CKS<span className="text-blue-600">.DEV</span>
            </span>
          </div>
          <div className="glass-pill px-2.5 py-1 rounded-full text-[10px] font-bold text-blue-700 dark:text-blue-300 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-blue-500" />
            <span>GVPT &apos;27</span>
          </div>
        </div>

        {/* Portrait Frame */}
        <div className="relative w-full h-[240px] sm:h-[265px] rounded-2xl overflow-hidden bg-gradient-to-br from-blue-100 via-sky-50 to-indigo-100 dark:from-slate-800 dark:to-blue-950/60 border border-white/60 dark:border-slate-700/60">
          <Image
            src="/chaitanya-original-portrait.jpg"
            alt="Chaitanya Kumar Sahu"
            fill
            priority
            className="object-cover object-top transition-transform duration-500 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-transparent to-transparent pointer-events-none" />

          {/* Bottom-left Role Tag inside photo */}
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
            <div className="glass-pill px-3 py-1 rounded-full flex items-center gap-1.5 text-[11px] font-bold text-slate-900 dark:text-white">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Open for Opportunities</span>
            </div>
            <div className="w-7 h-7 rounded-full glass-pill flex items-center justify-center text-blue-600 dark:text-blue-400">
              <Send className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {/* Card Footer: Identity & Barcode/QR */}
        <div className="relative z-10 pt-3.5 px-1.5 flex items-center justify-between gap-2">
          <div>
            <p className="text-sm font-extrabold text-[var(--text-primary)] leading-tight">
              Chaitanya Kumar Sahu
            </p>
            <p className="text-[11px] font-mono text-[var(--text-muted)] flex items-center gap-1 mt-0.5">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
              <span>Full-Stack · Security</span>
            </p>
            <p className="text-[10px] font-mono text-[var(--text-muted)] flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 text-emerald-500" />
              <span>Visakhapatnam, IN</span>
            </p>
          </div>
          <div className="p-2 rounded-xl bg-white/70 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 text-[var(--text-primary)]">
            <QrCode className="w-7 h-7 text-blue-600 dark:text-blue-400" />
          </div>
        </div>
      </motion.div>
    </div>
  );
};
