"use client";

import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, Text, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

interface KeyItem {
  label: string;
  category: string;
  useCase: string;
  color: string;
  textColor: string;
}

const KEYS: KeyItem[] = [
  { label: "React", category: "Interface", useCase: "Component-driven interactive UIs", color: "#FFFFFF", textColor: "#0B1120" },
  { label: "Next.js", category: "Interface", useCase: "App Router & static/SSR web apps", color: "#FFFFFF", textColor: "#0B1120" },
  { label: "TS", category: "Interface", useCase: "Type-safe frontend & API contracts", color: "#FFFFFF", textColor: "#0B1120" },
  { label: "Tailwind", category: "Interface", useCase: "Rapid editorial design systems", color: "#FFFFFF", textColor: "#0B1120" },
  { label: "GSAP", category: "Motion", useCase: "ScrollTrigger & 60fps timelines", color: "#E2E8F0", textColor: "#0B1120" },
  { label: "Three.js", category: "Motion", useCase: "Interactive 3D WebGL experiences", color: "#E2E8F0", textColor: "#0B1120" },
  { label: "Python", category: "Server & APIs", useCase: "Backend services & automation", color: "#334155", textColor: "#FFFFFF" },
  { label: "FastAPI", category: "Server & APIs", useCase: "High-speed REST APIs & validation", color: "#334155", textColor: "#FFFFFF" },
  { label: "Django", category: "Server & APIs", useCase: "Structured full-stack web backends", color: "#334155", textColor: "#FFFFFF" },
  { label: "SQLite", category: "Data", useCase: "Local-first structured storage", color: "#0B1120", textColor: "#FFFFFF" },
  { label: "Postgres", category: "Data", useCase: "Relational production databases", color: "#0B1120", textColor: "#FFFFFF" },
  { label: "VAPT", category: "Security", useCase: "Web app vulnerability assessment", color: "#1D68EE", textColor: "#FFFFFF" },
];

function Keycap({
  item,
  position,
  onSelect,
}: {
  item: KeyItem;
  position: [number, number, number];
  onSelect: (k: KeyItem) => void;
}) {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (!meshRef.current) return;
    const targetY = hovered ? -0.08 : 0;
    meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, targetY, 0.2);
  });

  return (
    <group
      ref={meshRef}
      position={position}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        onSelect(item);
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(item);
      }}
    >
      <RoundedBox args={[0.85, 0.35, 0.85]} radius={0.08} smoothness={4}>
        <meshStandardMaterial color={item.color} roughness={0.35} metalness={0.1} />
      </RoundedBox>
      <Text
        position={[0, 0.19, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.16}
        color={item.textColor}
        anchorX="center"
        anchorY="middle"
      >
        {item.label}
      </Text>
    </group>
  );
}

export function ToolkitKeyboard() {
  const [activeKey, setActiveKey] = useState<KeyItem>(KEYS[0]);

  return (
    <section className="py-20 lg:py-28 bg-[var(--bg-primary)] border-b border-[var(--border)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
            Interactive 3D Toolkit
          </p>
          <h2 className="font-display text-3xl font-extrabold text-[var(--ink)] sm:text-5xl">
            Every key is a tool I <span className="text-[var(--accent)]">ship</span> with.
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-center">
          {/* Left Live Info Panel */}
          <div className="lg:col-span-4 border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 font-mono text-xs">
              <span className="text-[var(--accent)] font-semibold">{activeKey.category}</span>
              <span className="text-[var(--text-muted)]">Hover or tap a key</span>
            </div>
            <h3 className="font-display text-3xl font-extrabold text-[var(--ink)]">
              {activeKey.label}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {activeKey.useCase}
            </p>
            <button
              type="button"
              onClick={() => {
                if (window.__lenis) window.__lenis.scrollTo("#contact");
                else document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full border border-[var(--border-strong)] bg-[var(--bg-primary)] py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              SPACE FOR YOUR IDEA →
            </button>
          </div>

          {/* Right 3D R3F Keyboard */}
          <div className="lg:col-span-8 h-[340px] sm:h-[400px] border border-[var(--border)] bg-[var(--surface)]">
            <Canvas camera={{ position: [0, 4.2, 4.2], fov: 38 }} dpr={[1, 2]}>
              <ambientLight intensity={0.8} />
              <directionalLight position={[4, 8, 4]} intensity={1.1} />
              <group rotation={[0.15, 0, 0]} position={[0, 0.2, 0]}>
                {KEYS.map((item, idx) => {
                  const col = idx % 4;
                  const row = Math.floor(idx / 4);
                  const x = (col - 1.5) * 1.05;
                  const z = (row - 1) * 1.05;
                  return (
                    <Keycap
                      key={item.label}
                      item={item}
                      position={[x, 0, z]}
                      onSelect={setActiveKey}
                    />
                  );
                })}
              </group>
              <ContactShadows position={[0, -0.35, 0]} opacity={0.35} scale={10} blur={2} />
            </Canvas>
          </div>
        </div>
      </div>
    </section>
  );
}
