"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SITE_CONFIG } from "@/content";
import { MagneticButton } from "./MagneticButton";
import { useBuilder } from "./BuilderContext";

const TAGLINE = "I build AI products that actually ship.";
const SUBTITLE = "Data Science • AI Builder, Bengaluru, India";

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
      className="pointer-events-none absolute -inset-1.5 z-30 border border-dashed border-[#F97316]/85 transition-opacity duration-200"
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

  const { animationsDisabled, setHeroBuilding, exitCursors } = useBuilder();

  const [imgFailed, setImgFailed] = useState(false);
  const [phase, setPhase] = useState<BuildPhase>("done");
  const [elapsedMs, setElapsedMs] = useState(2350);
  const [isMobileIntro, setIsMobileIntro] = useState(false);
  const [box, setBox] = useState<{ w: number; h: number }>({ w: 1400, h: 660 });
  const startedRef = useRef(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  const finishIntro = () => {
    setElapsedMs(2350);
    setPhase("done");
    setHeroBuilding(false);
    exitCursors();
  };

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let savedSkip = false;
    try {
      savedSkip = localStorage.getItem("mu_skip_anims_v1") === "1";
    } catch {
      savedSkip = false;
    }

    if (reduced || savedSkip) {
      setPhase("done");
      setElapsedMs(2350);
      setHeroBuilding(false);
      return;
    }

    const desktopCapable =
      window.innerWidth >= 768 &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (!desktopCapable) {
      setIsMobileIntro(true);
      setPhase("done");
      setElapsedMs(2350);
      setHeroBuilding(false);
      return;
    }

    const rect = wrapperRef.current?.getBoundingClientRect();
    if (rect && rect.width > 0 && rect.height > 0) {
      setBox({ w: rect.width, h: rect.height });
    }

    setElapsedMs(0);
    setPhase("building");
    setHeroBuilding(true);
  }, [setHeroBuilding]);

  useEffect(() => {
    if (animationsDisabled && phase === "building") {
      finishIntro();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animationsDisabled, phase]);

  // Fast wall-clock 2.2s hero build sequence (counters start WITH headline & finish in 540ms!)
  useEffect(() => {
    if (phase !== "building") return;

    const totalMs = 2200;
    let rafId = 0;
    let startTs = performance.now();
    let hiddenAt: number | null = null;

    const onVisibility = () => {
      if (document.hidden) {
        hiddenAt = performance.now();
      } else if (hiddenAt !== null) {
        startTs += performance.now() - hiddenAt;
        hiddenAt = null;
      }
    };

    const tick = (now: number) => {
      if (document.hidden) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      const elapsed = Math.max(0, now - startTs);
      setElapsedMs(elapsed);
      if (elapsed >= totalMs) {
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

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  // Event-driven subtle constellation background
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

    const starCount = window.innerWidth < 640 ? 55 : 140;
    const stars = Array.from({ length: starCount }, (_, i) => ({
      rx: ((i * 73) % 100) / 100 + ((i * 19) % 30) / 1000,
      ry: ((i * 41) % 100) / 100 + ((i * 23) % 30) / 1000,
      r: i % 4 === 0 ? 1.4 : 0.9,
      a: i % 5 === 0 ? 0.42 : 0.2,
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
      const maxDist = 110;

      const nearby = stars
        .map((s) => {
          const x = s.rx * w;
          const y = s.ry * h;
          return { x, y, d: Math.hypot(x - px, y - py) };
        })
        .filter((s) => s.d <= maxDist)
        .sort((a, b) => a.d - b.d)
        .slice(0, 4);

      for (let i = 0; i < nearby.length; i++) {
        const target = nearby[i];
        const fade = 1 - target.d / maxDist;
        ctx.strokeStyle = `rgba(249, 115, 22, ${(0.18 + fade * 0.42).toFixed(2)})`;
        ctx.lineWidth = i === 0 ? 1.0 : 0.65;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(target.x, target.y);
        ctx.stroke();
      }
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
    pointerRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
      active: true,
    };
    scheduleDraw();
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
    scheduleDraw();
  };

  // --- Snappy wall-clock 2.2s timeline: full cream headline from frame 0, counters start WITH headline! ---
  const building = phase === "building";
  const t = building ? elapsedMs : 2350;
  const prog = (start: number, end: number) =>
    Math.max(0, Math.min(1, (t - start) / (end - start)));
  const easeOutBack = (x: number) => {
    const c1 = 1.25;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  };
  const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);

  // Headline ALWAYS full cream (#F5EAD6) opacity 1 — animate slide & highlight outline only!
  const meetP = easeOutBack(prog(20, 380));
  const meetX = building ? (1 - meetP) * -90 : 0;
  const meetSelected = building && t >= 20 && t <= 520;

  const ukaniP = easeOutBack(prog(180, 560));
  const ukaniX = building ? (1 - ukaniP) * -90 : 0;
  const ukaniSelected = building && t >= 180 && t <= 720;

  const photoSlideP = easeOutCubic(prog(80, 580));
  const photoResizeP = easeOutCubic(prog(580, 960));
  const photoX = building ? (1 - photoSlideP) * 100 : 0;
  const photoScale = building ? 0.92 + photoResizeP * 0.08 : 1;
  const photoOpacity = building ? Math.max(0.55, Math.min(1, prog(60, 280))) : 1;
  const photoSelected = building && t >= 120 && t <= 1120;

  const taglineCount = building
    ? Math.floor(prog(560, 1220) * TAGLINE.length)
    : TAGLINE.length;
  const visibleTagline = TAGLINE.slice(0, taglineCount);
  const typingActive = building && t >= 540 && t <= 1300;
  const subtitleOpacity = building ? Math.max(0.45, easeOutCubic(prog(1050, 1400))) : 1;

  const viewWorkP = easeOutBack(prog(980, 1400));
  const viewWorkX = building ? (1 - viewWorkP) * -46 : 0;
  const viewWorkY = building ? (1 - viewWorkP) * 14 : 0;
  const viewWorkOpacity = building ? Math.max(0.55, Math.min(1, prog(940, 1180))) : 1;
  const viewWorkPress = building && t >= 1420 && t <= 1580 ? 0.92 : 1;

  const resumeP = easeOutBack(prog(1320, 1620));
  const resumeScale = building ? 0.88 + resumeP * 0.12 : 1;
  const resumeOpacity = building ? Math.max(0.55, Math.min(1, prog(1300, 1500))) : 1;

  // Counters START WITH HEADLINE and finish in 540ms (settled by 0.6s!)
  const metricP = building ? easeOutCubic(prog(60, 600)) : 1;
  const cgpaVal = (8.15 * metricP).toFixed(2);
  const commitsVal = Math.round(94 * metricP);
  const liveVal = Math.round(3 * metricP);
  const oracleVal = `${Math.round(98 * metricP)}%`;

  const chromeOpacity = building ? 1 - prog(1720, 2120) : 0;
  const cursorOpacity = building ? 1 - prog(1780, 2140) : 0;

  const cursorPositions = useMemo(() => {
    const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
    const w = box.w;
    const h = box.h;

    const ax =
      t < 420
        ? lerp(6, 23, easeOutCubic(prog(20, 420)))
        : t < 680
        ? lerp(23, 24, easeOutCubic(prog(420, 680)))
        : lerp(24, 14, easeOutCubic(prog(680, 2150)));
    const ay =
      t < 420
        ? lerp(24, 27, easeOutCubic(prog(20, 420)))
        : t < 680
        ? lerp(27, 46, easeOutCubic(prog(420, 680)))
        : lerp(46, 34, easeOutCubic(prog(680, 2150)));

    const bx =
      t < 640
        ? lerp(88, 72, easeOutCubic(prog(100, 640)))
        : t < 1020
        ? lerp(72, 85, easeOutCubic(prog(640, 1020)))
        : lerp(85, 88, easeOutCubic(prog(1020, 2150)));
    const by =
      t < 640
        ? lerp(30, 48, easeOutCubic(prog(100, 640)))
        : t < 1020
        ? lerp(48, 69, easeOutCubic(prog(640, 1020)))
        : lerp(69, 44, easeOutCubic(prog(1020, 2150)));

    const typeP = prog(680, 1340);
    const cx =
      t < 680
        ? lerp(84, 6, easeOutCubic(prog(420, 680)))
        : t < 1420
        ? lerp(6, 32, typeP)
        : lerp(32, 26, easeOutCubic(prog(1420, 2150)));
    const cy =
      t < 680
        ? lerp(14, 62, easeOutCubic(prog(420, 680)))
        : t < 1420
        ? 62
        : lerp(62, 56, easeOutCubic(prog(1420, 2150)));

    const dx =
      t < 1520
        ? lerp(4, 9.5, easeOutCubic(prog(1020, 1520)))
        : t < 1760
        ? 9.5
        : lerp(9.5, 6, easeOutCubic(prog(1760, 2150)));
    const dy =
      t < 1520
        ? lerp(82, 78, easeOutCubic(prog(1020, 1520)))
        : t < 1760
        ? 78
        : lerp(78, 76, easeOutCubic(prog(1760, 2150)));

    const sweepP = easeOutCubic(prog(60, 600));
    const ex = t < 60 ? lerp(88, 12, prog(0, 60)) : lerp(12, 84, sweepP);
    const ey = 90;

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
      {/* Faint design-tool grid + ruler marks during hero build */}
      {building && (
        <div
          aria-hidden="true"
          style={{ opacity: chromeOpacity }}
          className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(245,234,214,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,234,214,0.045) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
          <div className="absolute top-0 left-0 right-0 flex h-5 items-end justify-between border-b border-[#F5EAD6]/10 bg-[#050505]/60 px-4 font-mono text-[9px] text-[#CFC0A6]/65">
            {rulerTicks.map((tick) => (
              <span key={tick} className="flex flex-col items-center gap-0.5">
                <span>{tick * 12}</span>
                <span className="h-1.5 w-px bg-[#F5EAD6]/20" />
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Hero builder cursors (exit cleanly at 2.65s!) */}
      {building && (
        <div
          aria-hidden="true"
          style={{ opacity: cursorOpacity }}
          className="pointer-events-none absolute inset-0 z-40 hidden overflow-hidden md:block"
        >
          <div className="absolute top-0 left-0 will-change-transform" style={{ transform: `translate3d(${cursorPositions.a.x}px, ${cursorPositions.a.y}px, 0)` }}>
            <CursorBadge label="Python" bg="#EA580C" text="#F5EAD6" arrowFill="#F97316" />
          </div>
          <div className="absolute top-0 left-0 will-change-transform" style={{ transform: `translate3d(${cursorPositions.b.x}px, ${cursorPositions.b.y}px, 0)`, opacity: t >= 100 ? 1 : 0 }}>
            <CursorBadge label="pandas" bg="#F5EAD6" text="#050505" arrowFill="#F5EAD6" />
          </div>
          <div className="absolute top-0 left-0 will-change-transform" style={{ transform: `translate3d(${cursorPositions.c.x}px, ${cursorPositions.c.y}px, 0)`, opacity: t >= 420 ? 1 : 0 }}>
            <CursorBadge label="Gemini API" bg="#F9A8D4" text="#050505" arrowFill="#F9A8D4" />
          </div>
          <div className="absolute top-0 left-0 will-change-transform" style={{ transform: `translate3d(${cursorPositions.d.x}px, ${cursorPositions.d.y}px, 0)`, opacity: t >= 1020 ? 1 : 0 }}>
            <CursorBadge label="React" bg="#B8A98F" text="#050505" arrowFill="#B8A98F" />
          </div>
          <div className="absolute top-0 left-0 will-change-transform" style={{ transform: `translate3d(${cursorPositions.e.x}px, ${cursorPositions.e.y}px, 0)`, opacity: t >= 1100 ? 1 : 0 }}>
            <CursorBadge label="Supabase" bg="#4ADE80" text="#050505" arrowFill="#4ADE80" />
          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <section
        id="top"
        ref={heroRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative overflow-hidden bg-[#050505]"
      >
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
        />

        <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col justify-between px-5 pt-4 pb-6 sm:px-8 md:min-h-[min(calc(100svh-8.5rem),580px)] md:flex-row md:items-end md:pb-0 md:pt-6 lg:px-10">
          {/* LEFT: Typography & CTAs */}
          <div className="relative z-20 flex flex-col justify-end md:w-[50%] md:pb-10 md:pt-4 lg:w-[52%]">
            <h1
              aria-label="Meet Ukani"
              className="font-condensed uppercase text-[#F5EAD6] select-none"
              style={{
                fontSize: "clamp(4.2rem, min(14vw, 19.5vh), 11.8rem)",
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
                      ? { transform: `translate3d(${meetX}px, 0, 0)` }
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
                      ? { transform: `translate3d(${ukaniX}px, 0, 0)` }
                      : undefined
                  }
                >
                  Ukani
                  <SelectionFrame active={ukaniSelected} label="h1.last" />
                </span>
              </span>
            </h1>

            {/* Mobile portrait (<768px) with warm rim backlight — never overlaps UKANI */}
            <div
              className={`relative mx-auto mt-3 w-full max-w-[300px] sm:mt-4 sm:max-w-[340px] md:hidden ${
                isMobileIntro ? "hero-photo-in" : ""
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.22)_0%,rgba(245,234,214,0.08)_42%,transparent_72%)] blur-xl"
              />
              {imgFailed ? (
                <div role="img" aria-label="Meet Ukani" className="flex aspect-square w-full items-center justify-center rounded-2xl border border-[#F97316]/35 bg-[#111111] font-condensed text-7xl text-[#F5EAD6]">
                  MU
                </div>
              ) : (
                <div className="relative aspect-[1/0.9] w-full overflow-hidden rounded-2xl border border-[#2f2922]/80 bg-[#0b0a08]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/meet-cutout.webp"
                    alt="Meet Ukani"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-contain object-bottom brightness-[1.09] contrast-[1.10] sepia-[0.03]"
                  />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#050505] via-[#050505]/50 to-transparent" />
                </div>
              )}
            </div>

            <p className={`mt-3 min-h-[1.6em] max-w-xl text-lg font-medium leading-snug text-[#F5EAD6] sm:text-xl md:mt-6 lg:text-2xl ${isMobileIntro ? "hero-rise-3" : ""}`}>
              <span className="sr-only">{TAGLINE}</span>
              <span aria-hidden="true">
                {visibleTagline}
                {typingActive && (
                  <span className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-[#F97316] align-middle" />
                )}
              </span>
            </p>

            <p
              className={`mt-1.5 font-mono text-xs tracking-wide text-[#CFC0A6] sm:text-sm ${isMobileIntro ? "hero-rise-4" : ""}`}
              style={building ? { opacity: subtitleOpacity } : undefined}
            >
              {SUBTITLE}
            </p>

            <div className={`mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:items-center sm:gap-3 ${isMobileIntro ? "hero-rise-5" : ""}`}>
              <div
                className="will-change-transform"
                style={
                  building
                    ? { transform: `translate3d(${viewWorkX}px, ${viewWorkY}px, 0) scale(${viewWorkPress})`, opacity: viewWorkOpacity }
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
                    ? { transform: `scale(${resumeScale})`, opacity: resumeOpacity }
                    : undefined
                }
              >
                <MagneticButton
                  href={SITE_CONFIG.resumePath ?? "/resume/meet-ukani-resume.pdf"}
                  target="_blank"
                  rel="noopener noreferrer"
                  strength={0.36}
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-[#F5EAD6]/65 bg-[#050505]/70 px-8 py-3 text-sm font-semibold text-[#F5EAD6] backdrop-blur-sm transition-all duration-200 hover:border-[#F97316] hover:bg-[#F97316]/10 hover:text-[#F97316] sm:w-auto"
                >
                  Resume
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* RIGHT: Relit portrait with deliberate warm studio rim & soft frame glow */}
          <motion.div
            style={{ y: photoY }}
            className="pointer-events-none relative z-10 hidden md:flex md:w-[54%] md:-ml-[6%] md:items-end md:justify-end lg:w-[52%]"
          >
            <div
              className="relative h-[min(450px,68svh)] w-full max-w-[540px] will-change-transform lg:h-[min(545px,72svh)] lg:max-w-[610px]"
              style={
                building
                  ? { transform: `translate3d(${photoX}px, 0, 0) scale(${photoScale})`, opacity: photoOpacity, transformOrigin: "center bottom" }
                  : undefined
              }
            >
              {/* Warm studio backlight halo so Meet stands out crisply against #050505 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[14%] right-[8%] top-[10%] bottom-[8%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.22)_0%,rgba(245,234,214,0.10)_38%,transparent_72%)] blur-2xl"
              />

              {/* Deliberate thin editorial edge frame behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[14%] right-[6%] top-[15%] bottom-[6%] rounded-t-[2rem] border border-[#F97316]/25 border-b-0 bg-gradient-to-b from-[#17120d]/70 via-[#0e0c0a]/35 to-transparent shadow-[0_0_60px_-20px_rgba(249,115,22,0.28)]"
              />

              {imgFailed ? (
                <div role="img" aria-label="Meet Ukani" className="relative flex h-full w-full items-center justify-center rounded-2xl bg-[#111111] font-condensed text-9xl text-[#F5EAD6]">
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
                    className="relative z-10 h-full w-full object-contain object-bottom brightness-[1.10] contrast-[1.12] saturate-[0.98] sepia-[0.03] drop-shadow-[0_0_24px_rgba(249,115,22,0.18)]"
                  />
                  <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent" />
                </>
              )}

              {/* Selection outline during portrait drag & corner resize */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute left-[14%] right-[6%] top-[15%] bottom-[6%] z-30 border border-dashed border-[#F97316]/85 transition-opacity duration-300 ${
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

      {/* SLIM METRICS PROOF STRIP */}
      <section
        aria-label="Key quantified outcomes"
        className="relative z-20 mb-2 border-y border-[#221e19] bg-[#050505] py-4 sm:py-5"
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-x-6 gap-y-4 px-5 sm:grid-cols-3 sm:px-8 lg:grid-cols-5 lg:px-10">
          <div className="flex flex-col gap-0.5">
            <span className="font-display text-2xl font-bold tracking-tight text-[#F5EAD6] sm:text-3xl">{cgpaVal}</span>
            <span className="font-mono text-[11px] leading-snug text-[#CFC0A6] sm:text-xs">CGPA</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-display text-2xl font-bold tracking-tight text-[#F5EAD6] sm:text-3xl">{commitsVal}</span>
            <span className="font-mono text-[11px] leading-snug text-[#CFC0A6] sm:text-xs">solo commits on SARVAM-X</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-display text-2xl font-bold tracking-tight text-[#F5EAD6] sm:text-3xl">{liveVal}</span>
            <span className="font-mono text-[11px] leading-snug text-[#CFC0A6] sm:text-xs">live projects · 1 updating</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-display text-2xl font-bold tracking-tight text-[#F5EAD6] sm:text-3xl">
              {oracleVal}
              <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#F97316] align-middle" />
            </span>
            <span className="font-mono text-[11px] leading-snug text-[#CFC0A6] sm:text-xs">Oracle AI Foundations</span>
          </div>
          <div className="col-span-2 flex flex-col gap-0.5 sm:col-span-1">
            <span className="font-display text-2xl font-bold tracking-tight text-[#F5EAD6] sm:text-3xl">VP</span>
            <span className="font-mono text-[11px] leading-snug text-[#CFC0A6] sm:text-xs">All Student Clubs</span>
          </div>
        </div>
      </section>
    </div>
  );
}
