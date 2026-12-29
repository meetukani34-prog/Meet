"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowDownRight, Sparkles } from "lucide-react";
import { HERO, SITE_CONFIG } from "@/content";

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

// Tight, crisp dot-matrix MU monogram (15 cols x 11 rows)
const MU_DOTS: string[] = [
  "##....##.##...#",
  "###..###.##...#",
  "####.###.##...#",
  "##.##.##.##...#",
  "##.##.##.##...#",
  "##....##.##...#",
  "##....##.##...#",
  "##....##.##...#",
  "##....##.##...#",
  "##....##..####.",
  "##....##...##..",
];

function DotMatrixMU() {
  const step = 6.2;
  const cols = MU_DOTS[0].length;
  const rows = MU_DOTS.length;
  const width = (cols - 1) * step + 10;
  const height = (rows - 1) * step + 10;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      aria-label="MU dot matrix monogram"
      style={{ width: "100%", height: "100%", maxWidth: "126px", maxHeight: "104px" }}
    >
      {MU_DOTS.map((row, r) =>
        row.split("").map((ch, c) =>
          ch === "#" ? (
            <circle
              key={`${r}-${c}`}
              cx={c * step + 5}
              cy={r * step + 5}
              r={2.25}
              fill="#22d3ee"
              opacity={0.95}
            />
          ) : (
            <circle
              key={`${r}-${c}`}
              cx={c * step + 5}
              cy={r * step + 5}
              r={0.85}
              fill="#1e293b"
              opacity={0.45}
            />
          )
        )
      )}
    </svg>
  );
}

const NAME_LETTERS = "MEET UKANI".split("");

export function HeroModelCard({ onResumeClick }: HeroModelCardProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.42,
    y: 0.34,
    active: false,
  });

  const [roleIdx, setRoleIdx] = useState(0);
  const [nearestSkill, setNearestSkill] = useState("Artificial Intelligence");
  const [hoveredLetter, setHoveredLetter] = useState<number | null>(null);

  // Rotate role words
  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const id = setInterval(() => {
      setRoleIdx((i) => (i + 1) % HERO.rotatingRoles.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  // Interactive embedding starfield canvas with live nearest-skill lines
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

    const starCount = window.innerWidth < 640 ? 55 : 120;
    const stars = Array.from({ length: starCount }, (_, i) => ({
      rx: ((i * 73) % 100) / 100 + Math.random() * 0.025,
      ry: ((i * 41) % 100) / 100 + Math.random() * 0.025,
      r: i % 4 === 0 ? 1.4 : 0.9,
      a: i % 5 === 0 ? 0.55 : 0.28,
      cyan: i % 3 === 0,
    }));

    let rafId = 0;
    let visible = true;

    const draw = () => {
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        ctx.fillStyle = s.cyan
          ? `rgba(34, 211, 238, ${s.a})`
          : `rgba(148, 163, 184, ${s.a})`;
        ctx.beginPath();
        ctx.arc(s.rx * w, s.ry * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const px = pointerRef.current.x * w;
      const py = pointerRef.current.y * h;

      const sorted = SKILL_NODES.map((node) => ({
        node,
        x: node.x * w,
        y: node.y * h,
        d: Math.hypot(node.x * w - px, node.y * h - py),
      })).sort((a, b) => a.d - b.d);

      const maxLines = pointerRef.current.active ? 5 : 4;
      for (let i = 0; i < Math.min(maxLines, sorted.length); i++) {
        const target = sorted[i];
        const alpha = i === 0 ? 0.55 : 0.28;
        ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
        ctx.lineWidth = i === 0 ? 1.1 : 0.75;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(target.x, target.y);
        ctx.stroke();

        ctx.fillStyle = i === 0 ? "#22d3ee" : "rgba(34,211,238,0.6)";
        ctx.beginPath();
        ctx.arc(target.x, target.y, i === 0 ? 2.4 : 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      if (pointerRef.current.active) {
        ctx.fillStyle = "rgba(34, 211, 238, 0.9)";
        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = () => {
      if (!visible) return;
      draw();
      rafId = requestAnimationFrame(loop);
    };

    draw();
    if (reduced) {
      window.addEventListener("resize", () => {
        resize();
        draw();
      });
      return;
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
      className="relative overflow-hidden border-b border-slate-800/80 bg-[#080c12]"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 pt-7 pb-12 sm:px-6 sm:pt-9 sm:pb-14 lg:px-8">
        {/* Top meta line: location + live nearest skill to cursor */}
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] sm:text-xs">
          <p className="text-slate-400">
            Data Science • AI • Builder, Bengaluru, India
          </p>
          <p className="hidden text-slate-400 sm:block">
            nearest skill to your cursor:{" "}
            <span className="font-semibold text-cyan-300">{nearestSkill}</span>
          </p>
        </div>

        {/* GIANT edge-to-edge kinetic MEET UKANI wordmark */}
        <h1
          aria-label="Meet Ukani"
          onMouseLeave={() => setHoveredLetter(null)}
          className="mt-3 select-none whitespace-nowrap font-sans text-white sm:mt-4"
          style={{
            fontSize: "clamp(3.1rem, 13.8vw, 12.2rem)",
            lineHeight: 0.88,
            letterSpacing: "-0.045em",
          }}
        >
          {NAME_LETTERS.map((char, idx) => {
            if (char === " ") {
              return (
                <span key={`space-${idx}`} className="inline-block w-[0.22em]">
                  {" "}
                </span>
              );
            }

            // Idle: full wordmark ultra-bold (900)
            // Hover: smooth variable-weight wave peaking at 900 under cursor, tapering to 200 away
            let weight = 900;
            if (hoveredLetter !== null) {
              const dist = Math.abs(hoveredLetter - idx);
              if (dist === 0) weight = 900;
              else if (dist === 1) weight = 780;
              else if (dist === 2) weight = 560;
              else if (dist === 3) weight = 360;
              else weight = 200;
            }

            return (
              <span
                key={`${char}-${idx}`}
                onMouseEnter={() => setHoveredLetter(idx)}
                className="inline-block text-white"
                style={{
                  fontWeight: weight,
                  fontVariationSettings: `"wght" ${weight}`,
                  transition:
                    "font-weight 220ms cubic-bezier(0.22,1,0.36,1), font-variation-settings 220ms cubic-bezier(0.22,1,0.36,1)",
                }}
              >
                {char}
              </span>
            );
          })}
        </h1>

        {/* Lower split: Editorial left + Sharp architectural Model Card right */}
        <div className="mt-8 grid items-end gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <div className="lg:col-span-7">
            <div className="min-h-[1.5rem] font-mono text-xs text-cyan-300 sm:text-sm">
              <AnimatePresence mode="wait">
                <motion.span
                  key={HERO.rotatingRoles[roleIdx]}
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={{ duration: 0.24 }}
                  className="inline-block font-medium"
                >
                  {HERO.rotatingRoles[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </div>

            <h2
              className="mt-2 max-w-2xl font-display font-bold text-white"
              style={{
                fontSize: "clamp(2.1rem, 4.4vw, 3.85rem)",
                lineHeight: 1.03,
                letterSpacing: "-0.03em",
              }}
            >
              {HERO.headline}
            </h2>

            <p className="mt-5 font-sans text-sm font-semibold text-white sm:text-base">
              {HERO.splitLine}
            </p>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {HERO.subheadline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex min-h-[44px] items-center gap-2 bg-cyan-400 px-5 py-2.5 font-mono text-xs font-bold tracking-wide text-slate-950 transition hover:bg-cyan-300"
              >
                <span>See Live Demos</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#lab"
                className="inline-flex min-h-[44px] items-center gap-2 border border-slate-700 bg-[#0b1018]/90 px-5 py-2.5 font-mono text-xs font-semibold text-slate-100 transition hover:border-cyan-400/70 hover:text-cyan-200"
              >
                <Sparkles className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>Play the Lab</span>
              </a>

              {SITE_CONFIG.resumePath ? (
                <a
                  href={SITE_CONFIG.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center px-3 py-2.5 font-mono text-xs font-semibold text-slate-200 underline decoration-slate-600 underline-offset-4 transition hover:text-white hover:decoration-cyan-400"
                >
                  Download Résumé
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onResumeClick}
                  className="inline-flex min-h-[44px] items-center px-3 py-2.5 font-mono text-xs font-semibold text-slate-200 underline decoration-slate-600 underline-offset-4 transition hover:text-white hover:decoration-cyan-400"
                >
                  Download Résumé
                </button>
              )}
            </div>
          </div>

          {/* Right column: Razor-sharp hairline architectural Model Card */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            aria-label="Model card metrics"
            className="lg:col-span-5"
          >
            <div className="border border-slate-800/95 bg-[#0a0f17]/92 backdrop-blur-sm">
              {/* Top row: Compact dot-matrix MU + inputs->outputs pipeline */}
              <div className="flex border-b border-slate-800/95">
                <div className="flex w-[148px] shrink-0 items-center justify-center border-r border-slate-800/95 bg-[#0d1420] p-4 sm:w-[168px]">
                  {SITE_CONFIG.photoPath ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={SITE_CONFIG.photoPath}
                      alt="Meet Ukani portrait"
                      className="h-28 w-28 object-cover"
                    />
                  ) : (
                    <DotMatrixMU />
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-center p-5 font-mono text-xs">
                  <p className="text-[11px] text-slate-400">inputs</p>
                  <p className="mt-0.5 font-sans text-sm font-semibold text-white">
                    messy data
                  </p>
                  <ArrowDown
                    className="my-2 h-3.5 w-3.5 text-cyan-400"
                    aria-hidden="true"
                  />
                  <p className="text-[11px] text-slate-400">outputs</p>
                  <p className="mt-0.5 font-sans text-sm font-semibold text-cyan-300">
                    shipped products
                  </p>
                </div>
              </div>

              {/* Lower 2x2 architectural metric cells */}
              <div className="grid grid-cols-2">
                <div className="border-r border-b border-slate-800/95 p-5">
                  <p className="font-display text-4xl font-bold tracking-tight text-white">
                    8.15
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-slate-400">
                    CGPA out of 10
                  </p>
                </div>

                <div className="border-b border-slate-800/95 p-5">
                  <p className="font-display text-4xl font-bold tracking-tight text-white">
                    94
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-slate-400">
                    Solo commits on SARVAM-X
                  </p>
                </div>

                <div className="border-r border-slate-800/95 p-5">
                  <p className="font-display text-4xl font-bold tracking-tight text-white">
                    4
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-slate-400">
                    Live projects deployed
                  </p>
                </div>

                <div className="p-5">
                  <p className="font-display text-4xl font-bold tracking-tight text-white">
                    98<span className="text-2xl text-cyan-300">%</span>
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-slate-400">
                    Oracle AI Foundations
                  </p>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
