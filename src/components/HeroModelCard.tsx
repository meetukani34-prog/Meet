"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SITE_CONFIG } from "@/content";
import { MagneticButton } from "./MagneticButton";
import { FigmaCursors, FigmaSelectionOutline } from "./FigmaCursors";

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

export function HeroModelCard() {
  const sectionRef = useRef<HTMLElement | null>(null);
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

  // Subtle desktop-only parallax on the portrait
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 44]);

  // Event-driven constellation canvas (0% idle CPU — only redraws on pointer move/resize)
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

  return (
    <section
      id="top"
      ref={sectionRef}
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

      {/* Figma-style collaborative skill cursors (desktop only) */}
      <FigmaCursors />

      {/* Live nearest skill to cursor readout (desktop) */}
      <p
        aria-live="polite"
        className="pointer-events-none absolute top-4 right-8 z-30 hidden font-mono text-xs text-[#CFC0A6] md:block lg:right-12"
      >
        <span>nearest skill to your cursor:&nbsp;</span>
        <span className="font-semibold text-[#F97316]">{nearestSkill}</span>
      </p>

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1440px] flex-col justify-between px-5 pt-4 pb-20 sm:px-8 md:min-h-[min(calc(100svh-6.75rem),630px)] md:flex-row md:items-end md:pb-0 md:pt-8 lg:px-12">
        {/* LEFT: Instant-paint editorial condensed typography & CTAs */}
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
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="hero-rise-1 block">Meet</span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <span className="hero-rise-2 block">Ukani</span>
            </span>
          </h1>

          {/* Phone-only portrait (<768px) placed cleanly below the name */}
          <div className="hero-photo-in relative mx-auto -mt-10 w-full max-w-[300px] sm:-mt-8 sm:max-w-[360px] md:hidden">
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

          {/* Tagline */}
          <p className="hero-rise-3 mt-3 max-w-xl text-lg font-medium leading-snug text-[#F5EAD6] sm:text-xl md:mt-6 lg:mt-8 lg:text-2xl">
            I build AI products that actually ship.
          </p>

          {/* Subtitle */}
          <p className="hero-rise-4 mt-2 font-mono text-xs tracking-wide text-[#B8A98F] sm:text-sm">
            Data Science • AI Builder, Bengaluru, India
          </p>

          {/* Two magnetic pill buttons */}
          <div className="hero-rise-5 mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:items-center sm:gap-3 lg:mt-9">
            <MagneticButton
              href="#work"
              strength={0.36}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#F97316] px-8 py-3 text-sm font-bold text-[#050505] transition-all duration-200 hover:bg-[#fb923c] hover:shadow-[0_0_26px_-4px_rgba(249,115,22,0.55)] sm:w-auto"
            >
              View work
            </MagneticButton>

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

        {/* RIGHT: Tablet + Desktop cutout portrait (768px+) with soft fades & subtle parallax */}
        <motion.div
          style={{ y: photoY }}
          className="hero-photo-in pointer-events-none relative z-10 hidden md:flex md:w-[54%] md:-ml-[8%] md:items-end md:justify-end lg:w-[56%] lg:-ml-[10%]"
        >
          {imgFailed ? (
            <div
              role="img"
              aria-label="Meet Ukani"
              className="flex h-[460px] w-full max-w-[560px] items-center justify-center rounded-2xl bg-[#111111] font-condensed text-9xl text-[#F5EAD6] lg:h-[560px]"
            >
              MU
            </div>
          ) : (
            <div className="relative h-[min(460px,68svh)] w-full max-w-[520px] lg:h-[min(580px,74svh)] lg:max-w-[650px] xl:h-[min(620px,76svh)] xl:max-w-[700px]">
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

              {/* Subtle Figma selection outline around portrait */}
              <FigmaSelectionOutline />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
