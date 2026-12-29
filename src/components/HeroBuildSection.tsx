"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SITE_CONFIG } from "@/content";
import { MagneticButton } from "./MagneticButton";

const SESSION_KEY = "mu_hero_built_v1";
const TAGLINE = "I build AI products that actually ship.";
const SUBTITLE = "Data Science • AI Builder, Bengaluru, India";

const SKILL_NODES = [
  { label: "Artificial Intelligence", x: 0.24, y: 0.24 },
  { label: "Machine Learning", x: 0.42, y: 0.34 },
  { label: "Data Science", x: 0.14, y: 0.46 },
  { label: "Python", x: 0.62, y: 0.22 },
  { label: "Next.js", x: 0.78, y: 0.36 },
  { label: "FastAPI", x: 0.32, y: 0.68 },
  { label: "TypeScript", x: 0.56, y: 0.58 },
  { label: "Supabase", x: 0.72, y: 0.72 },
  { label: "Google Gemini API", x: 0.88, y: 0.2 },
  { label: "Oracle Cloud AI", x: 0.18, y: 0.78 },
  { label: "React", x: 0.48, y: 0.76 },
  { label: "Tailwind CSS", x: 0.84, y: 0.56 },
];

type BuildPhase = "done" | "building";

function CursorBadge({
  label,
  bg,
  text,
  arrowFill,
}: {
  label: string;
  bg: string;
  text: string;
  arrowFill: string;
}) {
  return (
    <div className="flex flex-col items-start">
      <svg
        width="16"
        height="18"
        viewBox="0 0 16 18"
        fill="none"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]"
      >
        <path
          d="M1.4 1.3L14.2 8.2L7.9 9.9L5.4 16.2L1.4 1.3Z"
          fill={arrowFill}
          stroke="#050505"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className="-mt-0.5 ml-3 inline-flex items-center whitespace-nowrap rounded-md px-2 py-0.5 font-sans text-[11px] font-semibold leading-tight shadow-[0_6px_18px_rgba(0,0,0,0.65)]"
        style={{ backgroundColor: bg, color: text }}
      >
        {label}
      </span>
    </div>
  );
}

function SelectionFrame({
  active,
  label,
}: {
  active: boolean;
  label?: string;
}) {
  if (!active) return null;
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -inset-1.5 z-30 border border-dashed border-[#F97316]/85 transition-opacity duration-300"
    >
      {label && (
        <span
          className="absolute -top-5 left-0 whitespace-nowrap bg-[#F97316] px-1.5 py-0.5 font-mono font-bold text-[#050505]"
          style={{ fontSize: "10px", lineHeight: 1, letterSpacing: "0.02em" }}
        >
          {label}
        </span>
      )}
      <span className="absolute -top-[4px] -left-[4px] h-[7px] w-[7px] border border-[#F97316] bg-[#050505]" />
      <span className="absolute -top-[4px] -right-[4px] h-[7px] w-[7px] border border-[#F97316] bg-[#050505]" />
      <span className="absolute -bottom-[4px] -left-[4px] h-[7px] w-[7px] border border-[#F97316] bg-[#050505]" />
      <span className="absolute -bottom-[4px] -right-[4px] h-[7px] w-[7px] border border-[#F97316] bg-[#050505]" />
    </span>
  );
}

export function HeroBuildSection() {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });
  const drawRef = useRef<(() => void) | null>(null);
  const rafPendingRef = useRef(false);

  const [imgFailed, setImgFailed] = useState(false);
  const [nearestSkill, setNearestSkill] = useState("Artificial Intelligence");

  // Default to "done" on SSR so final hero is always present if JS fails / is disabled
  const [phase, setPhase] = useState<BuildPhase>("done");
  const [elapsedMs, setElapsedMs] = useState(5000);
  const [isMobileIntro, setIsMobileIntro] = useState(false);
  const [box, setBox] = useState<{ w: number; h: number }>({ w: 1440, h: 660 });

  // Subtle desktop-only parallax on the portrait
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 44]);

  const finishIntro = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage restrictions
    }
    setElapsedMs(5000);
    setPhase("done");
  };

  // Decide whether to run the build sequence on first visit of the session
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      finishIntro();
      return;
    }

    let alreadyBuilt = false;
    try {
      alreadyBuilt = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadyBuilt = false;
    }

    if (alreadyBuilt) {
      setPhase("done");
      setElapsedMs(5000);
      return;
    }

    const desktopCapable =
      window.innerWidth >= 768 &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (!desktopCapable) {
      setIsMobileIntro(true);
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // ignore
      }
      setPhase("done");
      setElapsedMs(5000);
      return;
    }

    // Measure wrapper for accurate cursor choreography coordinates
    const rect = wrapperRef.current?.getBoundingClientRect();
    if (rect && rect.width > 0 && rect.height > 0) {
      setBox({ w: rect.width, h: rect.height });
    }

    setElapsedMs(0);
    setPhase("building");
  }, []);

  // Drive the 4.8s timeline cleanly via requestAnimationFrame (pauses when tab hidden)
  useEffect(() => {
    if (phase !== "building") return;

    const totalMs = 4900;
    let rafId = 0;
    let lastTs = performance.now();
    let acc = 0;

    const tick = (now: number) => {
      if (document.hidden) {
        lastTs = now;
        rafId = requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min(80, now - lastTs);
      lastTs = now;
      acc += dt;
      setElapsedMs(acc);
      if (acc >= totalMs) {
        finishIntro();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const onResize = () => {
      const rect = wrapperRef.current?.getBoundingClientRect();
      if (rect && rect.width > 0 && rect.height > 0) {
        setBox({ w: rect.width, h: rect.height });
      }
    };

    const onInterrupt = () => finishIntro();

    window.addEventListener("resize", onResize);
    window.addEventListener("wheel", onInterrupt, { passive: true, once: true });
    window.addEventListener("keydown", onInterrupt, { once: true });
    window.addEventListener("pointerdown", onInterrupt, { once: true });

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("wheel", onInterrupt);
      window.removeEventListener("keydown", onInterrupt);
      window.removeEventListener("pointerdown", onInterrupt);
    };
  }, [phase]);

  // Event-driven warm cream/orange dot constellation canvas (0% idle CPU)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const starCount = window.innerWidth < 640 ? 60 : 150;
    const stars = Array.from({ length: starCount }, (_, i) => ({
      rx: ((i * 73) % 100) / 100 + ((i * 19) % 30) / 1000,
      ry: ((i * 41) % 100) / 100 + ((i * 23) % 30) / 1000,
      r: i % 4 === 0 ? 1.45 : 0.95,
      a: i % 5 === 0 ? 0.45 : 0.22,
      orange: i % 4 === 0,
    }));

    const draw = () => {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        ctx.fillStyle = s.orange
          ? `rgba(249, 115, 22, ${s.a})`
          : `rgba(245, 234, 214, ${s.a * 0.85})`;
        ctx.beginPath();
        ctx.arc(s.rx * w, s.ry * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!pointerRef.current.active) return;
      const px = pointerRef.current.x * w;
      const py = pointerRef.current.y * h;
      const maxDist = 115;

      const nearby = stars
        .map((s) => {
          const x = s.rx * w;
          const y = s.ry * h;
          return { x, y, d: Math.hypot(x - px, y - py) };
        })
        .filter((s) => s.d <= maxDist)
        .sort((a, b) => a.d - b.d)
        .slice(0, 5);

      for (let i = 0; i < nearby.length; i++) {
        const target = nearby[i];
        const fade = 1 - target.d / maxDist;
        ctx.strokeStyle = `rgba(249, 115, 22, ${(0.18 + fade * 0.48).toFixed(2)})`;
        ctx.lineWidth = i === 0 ? 1.0 : 0.7;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(target.x, target.y);
        ctx.stroke();

        ctx.fillStyle = i === 0 ? "#F97316" : "rgba(245, 234, 214, 0.75)";
        ctx.beginPath();
        ctx.arc(target.x, target.y, i === 0 ? 2.1 : 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "rgba(249, 115, 22, 0.88)";
      ctx.beginPath();
      ctx.arc(px, py, 1.8, 0, Math.PI * 2);
      ctx.fill();
    };

    drawRef.current = draw;
    draw();

    const onResize = () => {
      resize();
      draw();
    };
    window.addEventListener("resize", onResize);
    return () => {
      drawRef.current = null;
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const scheduleDraw = () => {
    if (rafPendingRef.current) return;
    rafPendingRef.current = true;
    requestAnimationFrame(() => {
      rafPendingRef.current = false;
      drawRef.current?.();
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    pointerRef.current = { x: nx, y: ny, active: true };
    scheduleDraw();

    let best = SKILL_NODES[0];
    let bestD = Infinity;
    for (const node of SKILL_NODES) {
      const d = Math.hypot(node.x - nx, node.y - ny);
      if (d < bestD) {
        bestD = d;
        best = node;
      }
    }
    if (best.label !== nearestSkill) setNearestSkill(best.label);
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
    scheduleDraw();
  };

  // --- Timeline progress helpers (0 -> 1) ---
  const building = phase === "building";
  const t = building ? elapsedMs : 5000;

  const prog = (start: number, end: number) =>
    Math.max(0, Math.min(1, (t - start) / (end - start)));
  const easeOutBack = (x: number) => {
    const c1 = 1.35;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  };
  const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);

  // Meet & Ukani drag-in
  const meetP = easeOutBack(prog(220, 960));
  const meetX = building ? (1 - meetP) * -150 : 0;
  const meetOpacity = building ? Math.min(1, prog(180, 420) * 1.15) : 1;
  const meetSelected = building && t >= 220 && t <= 1120;

  const ukaniP = easeOutBack(prog(760, 1480));
  const ukaniX = building ? (1 - ukaniP) * -150 : 0;
  const ukaniOpacity = building ? Math.min(1, prog(720, 960) * 1.15) : 1;
  const ukaniSelected = building && t >= 760 && t <= 1680;

  // Portrait drag-in + corner-handle resize
  const photoSlideP = easeOutCubic(prog(580, 1520));
  const photoResizeP = easeOutCubic(prog(1580, 2240));
  const photoX = building ? (1 - photoSlideP) * 165 : 0;
  const photoScale = building
    ? 0.90 + photoResizeP * 0.10
    : 1;
  const photoOpacity = building ? Math.min(1, prog(540, 860)) : 1;
  const photoSelected = building && t >= 640 && t <= 2550;

  // Tagline typing + subtitle fade
  const taglineCount = building
    ? Math.floor(prog(1880, 3120) * TAGLINE.length)
    : TAGLINE.length;
  const visibleTagline = TAGLINE.slice(0, taglineCount);
  const typingActive = building && t >= 1820 && t <= 3320;
  const subtitleOpacity = building ? easeOutCubic(prog(2980, 3450)) : 1;

  // View work drag-in + click press + Resume pop-in
  const viewWorkP = easeOutBack(prog(2820, 3480));
  const viewWorkX = building ? (1 - viewWorkP) * -75 : 0;
  const viewWorkY = building ? (1 - viewWorkP) * 32 : 0;
  const viewWorkOpacity = building ? Math.min(1, prog(2780, 3050)) : 1;
  const viewWorkPress =
    building && t >= 3520 && t <= 3760 ? 0.93 : 1;

  const resumeP = easeOutBack(prog(3560, 3960));
  const resumeScale = building ? 0.82 + resumeP * 0.18 : 1;
  const resumeOpacity = building ? Math.min(1, prog(3540, 3780)) : 1;

  // Metrics count-up
  const metricP = building ? easeOutCubic(prog(3450, 4480)) : 1;
  const cgpaVal = (8.15 * metricP).toFixed(2);
  const commitsVal = Math.round(94 * metricP);
  const liveVal = Math.round(4 * metricP);
  const oracleVal = `${Math.round(98 * metricP)}%`;

  // Faint grid/rulers fade in immediately, fade out cleanly at 4.35 -> 4.85s
  const chromeOpacity = building ? 1 - prog(4250, 4820) : 0;

  // Cursor global fade-out at end
  const cursorGlobalOpacity = building ? 1 - prog(4450, 4860) : 0;

  // Choreographed builder cursor positions (% of wrapper)
  const cursorPositions = useMemo(() => {
    const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
    const w = box.w;
    const h = box.h;

    // Cursor A (Python): drags "Meet" then "Ukani"
    let ax = 8;
    let ay = 26;
    if (t < 960) {
      const p = easeOutCubic(prog(100, 960));
      ax = lerp(-4, 24, p);
      ay = lerp(22, 27, p);
    } else if (t < 1520) {
      const p = easeOutCubic(prog(960, 1520));
      ax = lerp(24, 25, p);
      ay = lerp(27, 45, p);
    } else {
      const p = easeOutCubic(prog(1520, 4600));
      ax = lerp(25, 39, p);
      ay = lerp(45, 22, p);
    }

    // Cursor B (pandas): drags photo in, grabs bottom-right corner handle to resize
    let bx = 92;
    let by = 40;
    if (t < 1520) {
      const p = easeOutCubic(prog(420, 1520));
      bx = lerp(104, 73, p);
      by = lerp(34, 48, p);
    } else if (t < 2260) {
      const p = easeOutCubic(prog(1520, 2260));
      bx = lerp(73, 86, p);
      by = lerp(48, 70, p);
    } else {
      const p = easeOutCubic(prog(2260, 4600));
      bx = lerp(86, 89, p);
      by = lerp(70, 22, p);
    }

    // Cursor C (Gemini API): moves right along the tagline while typing
    const typeProgress = prog(1880, 3120);
    let cx = 42;
    let cy = 62;
    if (t < 1880) {
      const p = easeOutCubic(prog(1400, 1880));
      cx = lerp(52, 6, p);
      cy = lerp(10, 62, p);
    } else if (t < 3300) {
      cx = lerp(6, 33, typeProgress);
      cy = 62;
    } else {
      const p = easeOutCubic(prog(3300, 4600));
      cx = lerp(33, 44, p);
      cy = lerp(62, 16, p);
    }

    // Cursor D (React): drags "View work" and clicks it
    let dx = 12;
    let dy = 80;
    if (t < 3480) {
      const p = easeOutCubic(prog(2650, 3480));
      dx = lerp(-3, 9.5, p);
      dy = lerp(86, 78.5, p);
    } else if (t < 3850) {
      dx = 9.5;
      dy = 78.5;
    } else {
      const p = easeOutCubic(prog(3850, 4600));
      dx = lerp(9.5, 42, p);
      dy = lerp(78.5, 68, p);
    }

    // Cursor E (Supabase): sweeps across metrics strip while counting up
    const sweepP = easeOutCubic(prog(3450, 4480));
    const ex = t < 3450 ? lerp(-3, 6, prog(3150, 3450)) : lerp(6, 86, sweepP);
    const ey = 92;

    return {
      a: { x: (ax / 100) * w, y: (ay / 100) * h },
      b: { x: (bx / 100) * w, y: (by / 100) * h },
      c: { x: (cx / 100) * w, y: (cy / 100) * h },
      d: { x: (dx / 100) * w, y: (dy / 100) * h },
      e: { x: (ex / 100) * w, y: (ey / 100) * h },
    };
  }, [box.h, box.w, t]);

  const rulerTicks = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

  return (
    <div ref={wrapperRef} className="relative bg-[#050505]">
      {/* Faint design-tool grid + ruler marks (fade out cleanly when build completes) */}
      {building && (
        <div
          aria-hidden="true"
          style={{ opacity: chromeOpacity }}
          className="pointer-events-none absolute inset-0 z-[5] overflow-hidden transition-opacity duration-200"
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(245,234,214,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,234,214,0.045) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
          {/* Top ruler */}
          <div className="absolute top-0 left-0 right-0 flex h-5 items-end justify-between border-b border-[#F5EAD6]/10 bg-[#050505]/60 px-4 font-mono text-[9px] text-[#B8A98F]/60">
            {rulerTicks.map((tick) => (
              <span key={tick} className="flex flex-col items-center gap-0.5">
                <span>{tick * 12}</span>
                <span className="h-1.5 w-px bg-[#F5EAD6]/20" />
              </span>
            ))}
          </div>
          {/* Left ruler */}
          <div className="absolute top-5 bottom-0 left-0 flex w-5 flex-col items-end justify-between border-r border-[#F5EAD6]/10 bg-[#050505]/60 py-4 font-mono text-[8px] text-[#B8A98F]/50">
            {[0, 160, 320, 480, 640, 800].map((val) => (
              <span key={val} className="flex items-center gap-0.5 pr-0.5">
                <span className="h-px w-1.5 bg-[#F5EAD6]/20" />
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Choreographed Figma-style builder cursors (desktop first load only) */}
      {building && (
        <div
          aria-hidden="true"
          style={{ opacity: cursorGlobalOpacity }}
          className="pointer-events-none absolute inset-0 z-40 hidden overflow-hidden md:block"
        >
          <div
            className="absolute top-0 left-0 will-change-transform"
            style={{
              transform: `translate3d(${cursorPositions.a.x}px, ${cursorPositions.a.y}px, 0)`,
            }}
          >
            <CursorBadge
              label="Python"
              bg="#EA580C"
              text="#F5EAD6"
              arrowFill="#F97316"
            />
          </div>

          <div
            className="absolute top-0 left-0 will-change-transform"
            style={{
              transform: `translate3d(${cursorPositions.b.x}px, ${cursorPositions.b.y}px, 0)`,
            }}
          >
            <CursorBadge
              label="pandas"
              bg="#F5EAD6"
              text="#050505"
              arrowFill="#F5EAD6"
            />
          </div>

          <div
            className="absolute top-0 left-0 will-change-transform transition-opacity duration-200"
            style={{
              transform: `translate3d(${cursorPositions.c.x}px, ${cursorPositions.c.y}px, 0)`,
              opacity: t >= 1350 ? 1 : 0,
            }}
          >
            <CursorBadge
              label="Gemini API"
              bg="#F9A8D4"
              text="#050505"
              arrowFill="#F9A8D4"
            />
          </div>

          <div
            className="absolute top-0 left-0 will-change-transform transition-opacity duration-200"
            style={{
              transform: `translate3d(${cursorPositions.d.x}px, ${cursorPositions.d.y}px, 0)`,
              opacity: t >= 2600 ? 1 : 0,
            }}
          >
            <CursorBadge
              label="React"
              bg="#B8A98F"
              text="#050505"
              arrowFill="#B8A98F"
            />
          </div>

          <div
            className="absolute top-0 left-0 will-change-transform transition-opacity duration-200"
            style={{
              transform: `translate3d(${cursorPositions.e.x}px, ${cursorPositions.e.y}px, 0)`,
              opacity: t >= 3150 ? 1 : 0,
            }}
          >
            <CursorBadge
              label="Supabase"
              bg="#4ADE80"
              text="#050505"
              arrowFill="#4ADE80"
            />
          </div>
        </div>
      )}

      {/* Small Skip button (bottom-right, cream text) during intro */}
      {building && (
        <button
          type="button"
          onClick={finishIntro}
          className="fixed right-5 bottom-14 z-[65] cursor-pointer rounded-full border border-[#F5EAD6]/35 bg-[#111111]/95 px-4 py-1.5 font-mono text-xs font-medium text-[#F5EAD6] backdrop-blur-sm transition hover:border-[#F97316] hover:text-[#F97316]"
        >
          Skip
        </button>
      )}

      {/* HERO SECTION */}
      <section
        id="top"
        ref={heroRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative overflow-hidden bg-[#050505]"
      >
        {/* Interactive warm cream/orange dot constellation canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
        />

        {/* Live nearest skill to cursor readout (desktop) */}
        <p
          aria-live="polite"
          className="pointer-events-none absolute top-4 right-8 z-30 hidden font-mono text-xs text-[#CFC0A6] md:block lg:right-12"
        >
          <span>nearest skill to your cursor:&nbsp;</span>
          <span className="font-semibold text-[#F97316]">{nearestSkill}</span>
        </p>

        <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1440px] flex-col justify-between px-5 pt-4 pb-20 sm:px-8 md:min-h-[min(calc(100svh-6.75rem),630px)] md:flex-row md:items-end md:pb-0 md:pt-8 lg:px-12">
          {/* LEFT: Typography & CTAs (always in DOM for SEO & screen readers) */}
          <div className="relative z-20 flex flex-col justify-end md:w-[52%] md:pb-10 md:pt-6 lg:w-[54%]">
            <h1
              aria-label="Meet Ukani"
              className="font-condensed uppercase text-[#F5EAD6] select-none"
              style={{
                fontSize: "clamp(4.2rem, min(14.5vw, 20vh), 12.2rem)",
                lineHeight: 0.87,
                letterSpacing: "-0.02em",
              }}
            >
              <span className="block py-[0.02em]">
                <span
                  className={`relative inline-block will-change-transform ${
                    isMobileIntro ? "hero-rise-1" : ""
                  }`}
                  style={
                    building
                      ? {
                          transform: `translate3d(${meetX}px, 0, 0)`,
                          opacity: meetOpacity,
                        }
                      : undefined
                  }
                >
                  Meet
                  <SelectionFrame active={meetSelected} label="h1.first" />
                </span>
              </span>
              <span className="block py-[0.02em]">
                <span
                  className={`relative inline-block will-change-transform ${
                    isMobileIntro ? "hero-rise-2" : ""
                  }`}
                  style={
                    building
                      ? {
                          transform: `translate3d(${ukaniX}px, 0, 0)`,
                          opacity: ukaniOpacity,
                        }
                      : undefined
                  }
                >
                  Ukani
                  <SelectionFrame active={ukaniSelected} label="h1.last" />
                </span>
              </span>
            </h1>

            {/* Phone-only portrait (<768px) */}
            <div
              className={`relative mx-auto -mt-10 w-full max-w-[300px] sm:-mt-8 sm:max-w-[360px] md:hidden ${
                isMobileIntro ? "hero-photo-in" : ""
              }`}
            >
              {imgFailed ? (
                <div
                  role="img"
                  aria-label="Meet Ukani"
                  className="flex aspect-square w-full items-center justify-center rounded-2xl bg-[#111111] font-condensed text-7xl text-[#F5EAD6]"
                >
                  MU
                </div>
              ) : (
                <div className="relative aspect-[1/0.88] w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/meet-cutout.webp"
                    alt="Meet Ukani"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-contain object-bottom"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent"
                  />
                </div>
              )}
            </div>

            {/* Tagline (full text always in DOM for SEO; visually types during build) */}
            <p
              className={`mt-3 min-h-[1.6em] max-w-xl text-lg font-medium leading-snug text-[#F5EAD6] sm:text-xl md:mt-6 lg:mt-8 lg:text-2xl ${
                isMobileIntro ? "hero-rise-3" : ""
              }`}
            >
              <span className="sr-only">{TAGLINE}</span>
              <span aria-hidden="true">
                {visibleTagline}
                {typingActive && (
                  <span className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-[#F97316] align-middle" />
                )}
              </span>
            </p>

            {/* Subtitle */}
            <p
              className={`mt-2 font-mono text-xs tracking-wide text-[#CFC0A6] sm:text-sm ${
                isMobileIntro ? "hero-rise-4" : ""
              }`}
              style={building ? { opacity: subtitleOpacity } : undefined}
            >
              {SUBTITLE}
            </p>

            {/* Two magnetic pill buttons */}
            <div
              className={`mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:items-center sm:gap-3 lg:mt-9 ${
                isMobileIntro ? "hero-rise-5" : ""
              }`}
            >
              <div
                className="will-change-transform"
                style={
                  building
                    ? {
                        transform: `translate3d(${viewWorkX}px, ${viewWorkY}px, 0) scale(${viewWorkPress})`,
                        opacity: viewWorkOpacity,
                      }
                    : undefined
                }
              >
                <MagneticButton
                  href="#work"
                  strength={0.36}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#F97316] px-8 py-3 text-sm font-bold text-[#050505] transition-all duration-200 hover:bg-[#fb923c] hover:shadow-[0_0_26px_-4px_rgba(249,115,22,0.55)] sm:w-auto"
                >
                  View work
                </MagneticButton>
              </div>

              <div
                className="will-change-transform"
                style={
                  building
                    ? {
                        transform: `scale(${resumeScale})`,
                        opacity: resumeOpacity,
                      }
                    : undefined
                }
              >
                <MagneticButton
                  href={SITE_CONFIG.resumePath ?? "/resume/meet-ukani-resume.pdf"}
                  target="_blank"
                  rel="noopener noreferrer"
                  strength={0.36}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-[#F5EAD6]/65 bg-[#050505]/70 px-8 py-3 text-sm font-semibold text-[#F5EAD6] backdrop-blur-sm transition-all duration-200 hover:border-[#F97316] hover:bg-[#F97316]/10 hover:text-[#F97316] hover:shadow-[0_0_22px_-6px_rgba(249,115,22,0.45)] sm:w-auto"
                >
                  Resume
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* RIGHT: Tablet + Desktop cutout portrait */}
          <motion.div
            style={{ y: photoY }}
            className="pointer-events-none relative z-10 hidden md:flex md:w-[54%] md:-ml-[8%] md:items-end md:justify-end lg:w-[56%] lg:-ml-[10%]"
          >
            <div
              className="relative h-[min(460px,68svh)] w-full max-w-[520px] will-change-transform lg:h-[min(580px,74svh)] lg:max-w-[650px] xl:h-[min(620px,76svh)] xl:max-w-[700px]"
              style={
                building
                  ? {
                      transform: `translate3d(${photoX}px, 0, 0) scale(${photoScale})`,
                      opacity: photoOpacity,
                      transformOrigin: "center bottom",
                    }
                  : undefined
              }
            >
              {imgFailed ? (
                <div
                  role="img"
                  aria-label="Meet Ukani"
                  className="flex h-full w-full items-center justify-center rounded-2xl bg-[#111111] font-condensed text-9xl text-[#F5EAD6]"
                >
                  MU
                </div>
              ) : (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/meet-cutout.webp"
                    alt="Meet Ukani"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-contain object-bottom"
                  />
                  {/* Soft seamless dissolve into pure #050505 at bottom and edges */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#050505] to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-[#050505] to-transparent"
                  />
                </>
              )}

              {/* Selection frame visible during portrait drag & corner resize */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute left-[11%] right-[5%] top-[16%] bottom-[12%] border border-dashed border-[#F97316]/85 transition-opacity duration-400 ${
                  photoSelected ? "opacity-100" : "opacity-0"
                }`}
              >
                <span className="absolute -top-4.5 left-0 bg-[#F97316] px-1.5 py-0.5 font-mono text-[9px] font-bold leading-none text-[#050505]">
                  portrait
                </span>
                <span className="absolute -top-[4px] -left-[4px] h-[8px] w-[8px] border border-[#F97316] bg-[#050505]" />
                <span className="absolute -top-[4px] -right-[4px] h-[8px] w-[8px] border border-[#F97316] bg-[#050505]" />
                <span className="absolute -bottom-[4px] -left-[4px] h-[8px] w-[8px] border border-[#F97316] bg-[#050505]" />
                <span className="absolute -bottom-[4px] -right-[4px] h-[8px] w-[8px] border border-[#F97316] bg-[#F97316]" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SLIM METRICS PROOF STRIP (counts up live as Cursor E sweeps across) */}
      <section
        aria-label="Key quantified outcomes"
        className="relative z-20 border-y border-[#221e19] bg-[#050505] py-5 sm:py-6"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-x-6 gap-y-5 px-5 sm:grid-cols-3 sm:px-8 lg:grid-cols-5 lg:px-12">
          <div className="flex flex-col gap-0.5">
            <span className="font-display text-2xl font-bold tracking-tight text-[#F5EAD6] sm:text-3xl">
              {cgpaVal}
            </span>
            <span className="font-mono text-[11px] leading-snug text-[#CFC0A6] sm:text-xs">
              CGPA
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="font-display text-2xl font-bold tracking-tight text-[#F5EAD6] sm:text-3xl">
              {commitsVal}
            </span>
            <span className="font-mono text-[11px] leading-snug text-[#CFC0A6] sm:text-xs">
              solo commits on SARVAM-X
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="font-display text-2xl font-bold tracking-tight text-[#F5EAD6] sm:text-3xl">
              {liveVal}
            </span>
            <span className="font-mono text-[11px] leading-snug text-[#CFC0A6] sm:text-xs">
              live projects
            </span>
          </div>

          <div className="flex flex-col gap-0.5">
            <span className="font-display text-2xl font-bold tracking-tight text-[#F5EAD6] sm:text-3xl">
              {oracleVal}
              <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#F97316] align-middle" />
            </span>
            <span className="font-mono text-[11px] leading-snug text-[#CFC0A6] sm:text-xs">
              Oracle AI Foundations
            </span>
          </div>

          <div className="col-span-2 flex flex-col gap-0.5 sm:col-span-1">
            <span className="font-display text-2xl font-bold tracking-tight text-[#F5EAD6] sm:text-3xl">
              VP
            </span>
            <span className="font-mono text-[11px] leading-snug text-[#CFC0A6] sm:text-xs">
              All Student Clubs
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
