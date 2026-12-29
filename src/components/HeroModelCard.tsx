"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SITE_CONFIG } from "@/content";
import { MagneticButton } from "./MagneticButton";

interface HeroModelCardProps {
  onResumeClick: () => void;
}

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

export function HeroModelCard({ onResumeClick }: HeroModelCardProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });
  const [imgFailed, setImgFailed] = useState(false);
  const [nearestSkill, setNearestSkill] = useState("Artificial Intelligence");

  // Subtle desktop-only parallax on the portrait
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  // Subtle cream/orange dot constellation canvas with short cursor lines (115px radius)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const starCount = window.innerWidth < 640 ? 75 : 175;
    const stars = Array.from({ length: starCount }, (_, i) => ({
      rx: ((i * 73) % 100) / 100 + Math.random() * 0.03,
      ry: ((i * 41) % 100) / 100 + Math.random() * 0.03,
      r: i % 4 === 0 ? 1.45 : 0.95,
      a: i % 5 === 0 ? 0.45 : 0.22,
      orange: i % 4 === 0,
    }));

    let rafId = 0;
    let visible = true;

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

    const loop = () => {
      if (!visible) return;
      draw();
      rafId = requestAnimationFrame(loop);
    };

    draw();
    if (reduced) {
      const onResizeReduced = () => {
        resize();
        draw();
      };
      window.addEventListener("resize", onResizeReduced);
      return () => window.removeEventListener("resize", onResizeReduced);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(loop);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    pointerRef.current = { x: nx, y: ny, active: true };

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

      {/* Live nearest skill to cursor readout (desktop) */}
      <p
        aria-live="polite"
        className="pointer-events-none absolute top-4 right-8 z-30 hidden font-mono text-xs text-[#B8A98F] md:block lg:right-12"
      >
        nearest skill to your cursor:{" "}
        <span className="font-semibold text-[#F97316]">{nearestSkill}</span>
      </p>

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-[1440px] flex-col justify-between px-5 pt-4 pb-20 sm:px-8 md:pt-6 md:pb-0 lg:min-h-[min(calc(100svh-6.75rem),630px)] lg:flex-row lg:items-end lg:px-12">
        {/* LEFT: Editorial condensed typography & CTAs */}
        <div className="relative z-20 flex flex-col justify-end lg:w-[54%] lg:pb-10 lg:pt-6">
          <h1
            aria-label="Meet Ukani"
            className="font-condensed uppercase text-[#F5EAD6] select-none"
            style={{
              fontSize: "clamp(4.4rem, min(19vw, 20vh), 12.2rem)",
              lineHeight: 0.87,
              letterSpacing: "-0.02em",
            }}
          >
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.72,
                  delay: 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block"
              >
                Meet
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  duration: 0.76,
                  delay: 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block"
              >
                Ukani
              </motion.span>
            </span>
          </h1>

          {/* Mobile portrait placed cleanly below the name so text never covers the face */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto -mt-12 w-full max-w-[270px] lg:hidden"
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
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-contain object-bottom"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent"
                />
              </div>
            )}
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-xl text-lg font-medium leading-snug text-[#F5EAD6] sm:text-xl lg:mt-8 lg:text-2xl"
          >
            I build AI products that actually ship.
          </motion.p>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 font-mono text-xs tracking-wide text-[#B8A98F] sm:text-sm"
          >
            Data Science • AI Builder, Bengaluru, India
          </motion.p>

          {/* Two magnetic pill buttons with spring pull & orange highlight */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.54, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:items-center sm:gap-3 lg:mt-9"
          >
            <MagneticButton
              href="#work"
              strength={0.36}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#F97316] px-8 py-3 text-sm font-bold text-[#050505] shadow-[0_0_0_0_rgba(249,115,22,0)] transition-all duration-200 hover:bg-[#fb923c] hover:shadow-[0_0_26px_-4px_rgba(249,115,22,0.55)] sm:w-auto"
            >
              View work
            </MagneticButton>

            <MagneticButton
              href={SITE_CONFIG.resumePath ?? undefined}
              target={SITE_CONFIG.resumePath ? "_blank" : undefined}
              rel={SITE_CONFIG.resumePath ? "noopener noreferrer" : undefined}
              onClick={SITE_CONFIG.resumePath ? undefined : onResumeClick}
              strength={0.36}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-[#F5EAD6]/65 bg-[#050505]/70 px-8 py-3 text-sm font-semibold text-[#F5EAD6] backdrop-blur-sm transition-all duration-200 hover:border-[#F97316] hover:bg-[#F97316]/10 hover:text-[#F97316] hover:shadow-[0_0_22px_-6px_rgba(249,115,22,0.45)] sm:w-auto"
            >
              Resume
            </MagneticButton>
          </motion.div>
        </div>

        {/* RIGHT: Desktop cutout portrait with soft fades & subtle parallax */}
        <motion.div
          style={{ y: photoY }}
          initial={{ opacity: 0, scale: 0.965 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none relative z-10 hidden lg:flex lg:w-[56%] lg:-ml-[10%] lg:items-end lg:justify-end"
        >
          {imgFailed ? (
            <div
              role="img"
              aria-label="Meet Ukani"
              className="flex h-[560px] w-full max-w-[560px] items-center justify-center rounded-2xl bg-[#111111] font-condensed text-9xl text-[#F5EAD6]"
            >
              MU
            </div>
          ) : (
            <div className="relative h-[min(580px,74svh)] w-full max-w-[650px] xl:h-[min(620px,76svh)] xl:max-w-[700px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/meet-cutout.webp"
                alt="Meet Ukani"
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
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
