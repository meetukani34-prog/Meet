"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface CursorSpec {
  id: string;
  label: string;
  bg: string;
  text: string;
  border: string;
  arrowFill: string;
  // Safe coordinates (% of hero width/height) mostly in the open black corridors,
  // avoiding Meet's face, the "Meet Ukani" name, tagline, and buttons.
  path: { x: number; y: number }[];
  duration: number;
  delay: number;
}

const CURSORS: CursorSpec[] = [
  {
    id: "python",
    label: "Python",
    bg: "#EA580C",
    text: "#F5EAD6",
    border: "rgba(245,234,214,0.28)",
    arrowFill: "#F97316",
    path: [
      { x: 43, y: 26 },
      { x: 49, y: 40 },
      { x: 41, y: 54 },
      { x: 50, y: 31 },
    ],
    duration: 11,
    delay: 0.2,
  },
  {
    id: "pandas",
    label: "pandas",
    bg: "#F5EAD6",
    text: "#050505",
    border: "rgba(5,5,5,0.18)",
    arrowFill: "#F5EAD6",
    path: [
      { x: 45, y: 11 },
      { x: 50, y: 17 },
      { x: 42, y: 14 },
      { x: 48, y: 12 },
    ],
    duration: 13,
    delay: 0.8,
  },
  {
    id: "react",
    label: "React",
    bg: "#B8A98F",
    text: "#050505",
    border: "rgba(5,5,5,0.18)",
    arrowFill: "#B8A98F",
    path: [
      { x: 42, y: 74 },
      { x: 48, y: 80 },
      { x: 44, y: 66 },
      { x: 50, y: 76 },
    ],
    duration: 12,
    delay: 1.4,
  },
  {
    id: "supabase",
    label: "Supabase",
    bg: "#4ADE80",
    text: "#050505",
    border: "rgba(5,5,5,0.15)",
    arrowFill: "#4ADE80",
    path: [
      { x: 84, y: 20 },
      { x: 90, y: 31 },
      { x: 81, y: 28 },
      { x: 88, y: 16 },
    ],
    duration: 14,
    delay: 0.5,
  },
  {
    id: "gemini",
    label: "Gemini API",
    bg: "#F9A8D4",
    text: "#050505",
    border: "rgba(5,5,5,0.15)",
    arrowFill: "#F9A8D4",
    path: [
      { x: 32, y: 14 },
      { x: 39, y: 19 },
      { x: 35, y: 34 },
      { x: 33, y: 20 },
    ],
    duration: 10,
    delay: 1.1,
  },
  {
    id: "oracle",
    label: "Oracle AI",
    bg: "#EA580C",
    text: "#F5EAD6",
    border: "rgba(245,234,214,0.28)",
    arrowFill: "#F97316",
    path: [
      { x: 89, y: 50 },
      { x: 93, y: 62 },
      { x: 87, y: 42 },
      { x: 92, y: 54 },
    ],
    duration: 12.5,
    delay: 1.9,
  },
];

function CursorArrow({ fill }: { fill: string }) {
  return (
    <svg
      width="16"
      height="18"
      viewBox="0 0 16 18"
      fill="none"
      aria-hidden="true"
      className="shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)]"
    >
      <path
        d="M1.4 1.3L14.2 8.2L7.9 9.9L5.4 16.2L1.4 1.3Z"
        fill={fill}
        stroke="#050505"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RoamingCursor({
  spec,
  active,
  box,
}: {
  spec: CursorSpec;
  active: boolean;
  box: { w: number; h: number };
}) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!active) return;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let cancelled = false;

    const scheduleNext = (waitMs: number) => {
      timer = setTimeout(() => {
        if (cancelled) return;
        setStep((prev) => (prev + 1) % spec.path.length);
        // Slight pause at each stop before next smooth drift
        scheduleNext(spec.duration * 1000 + 900);
      }, waitMs);
    };

    scheduleNext(Math.round(spec.delay * 1000 + 1800));

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [active, spec.delay, spec.duration, spec.path.length]);

  const target = spec.path[step];
  const tx = (target.x / 100) * box.w;
  const ty = (target.y / 100) * box.h;

  return (
    <motion.div
      initial={{ x: (spec.path[0].x / 100) * box.w, y: (spec.path[0].y / 100) * box.h, opacity: 0 }}
      animate={{
        x: tx,
        y: ty,
        opacity: active ? 0.92 : 0.72,
      }}
      transition={{
        x: { duration: spec.duration, ease: "easeInOut" },
        y: { duration: spec.duration, ease: "easeInOut" },
        opacity: { duration: 0.6 },
      }}
      className="pointer-events-none absolute top-0 left-0 will-change-transform"
    >
      {/* Subtle idle wiggle wrapper */}
      <motion.div
        animate={
          active
            ? { rotate: [0, -2.5, 2, -1, 0], y: [0, -1.5, 0.5, 0] }
            : { rotate: 0, y: 0 }
        }
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: spec.delay,
        }}
        className="flex flex-col items-start"
      >
        <CursorArrow fill={spec.arrowFill} />
        <span
          className="-mt-0.5 ml-3 inline-flex items-center whitespace-nowrap rounded-md px-2 py-0.5 font-sans text-[11px] font-semibold leading-tight shadow-[0_6px_18px_rgba(0,0,0,0.55)]"
          style={{
            backgroundColor: spec.bg,
            color: spec.text,
            border: `1px solid ${spec.border}`,
          }}
        >
          {spec.label}
        </span>
      </motion.div>
    </motion.div>
  );
}

export function FigmaCursors() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [inView, setInView] = useState(true);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const evaluate = () => {
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const desktopWidth = window.innerWidth >= 768;
      setEnabled(finePointer && !reduced && desktopWidth);
    };

    evaluate();
    window.addEventListener("resize", evaluate);
    return () => window.removeEventListener("resize", evaluate);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setBox({ w: rect.width, h: rect.height });
      }
    };
    updateSize();

    const ro = new ResizeObserver(updateSize);
    ro.observe(el);

    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);

    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[15] hidden overflow-hidden md:block"
    >
      {box &&
        CURSORS.map((spec) => (
          <RoamingCursor
            key={spec.id}
            spec={spec}
            active={inView}
            box={box}
          />
        ))}
    </div>
  );
}

export function FigmaSelectionOutline() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;
    setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.75, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute left-[11%] right-[5%] top-[18%] bottom-[12%] hidden md:block"
    >
      {/* Thin dashed orange selection border */}
      <div className="h-full w-full border border-dashed border-[#F97316]/45" />

      {/* Top-left subtle Figma frame label */}
      <span className="absolute -top-5 left-0 inline-flex items-center gap-1 font-mono text-[10px] font-medium tracking-wide text-[#F97316]/80">
        portrait
      </span>

      {/* 4 small square corner handles */}
      <span className="absolute -top-[4px] -left-[4px] h-[7px] w-[7px] border border-[#F97316] bg-[#050505]" />
      <span className="absolute -top-[4px] -right-[4px] h-[7px] w-[7px] border border-[#F97316] bg-[#050505]" />
      <span className="absolute -bottom-[4px] -left-[4px] h-[7px] w-[7px] border border-[#F97316] bg-[#050505]" />
      <span className="absolute -bottom-[4px] -right-[4px] h-[7px] w-[7px] border border-[#F97316] bg-[#050505]" />
    </motion.div>
  );
}
