"use client";

import { useState, type MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp, Users, UserCheck, Star } from "lucide-react";
import type { Project } from "@/content";

interface ProjectCardProps {
  project: Project;
  highlighted?: boolean;
  dimmed?: boolean;
}

function MiniSparkline({ points, flagship }: { points: number[]; flagship?: boolean }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const range = Math.max(1, max - min);
  const width = 92;
  const height = 24;

  const coords = points
    .map((p, i) => {
      const x = (i / (points.length - 1)) * width;
      const y = height - ((p - min) / range) * (height - 4) - 2;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden="true"
      className="shrink-0 overflow-visible"
    >
      <polyline
        fill="none"
        stroke={flagship ? "#F97316" : "#B8A98F"}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={coords}
      />
    </svg>
  );
}

export function ProjectCard({ project, highlighted = false, dimmed = false }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const isTeam = project.id === "ayurctms";
  const isSolo = project.id === "sarvam-x";

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: dimmed ? 0.35 : 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      onMouseMove={onMouseMove}
      onMouseLeave={() => setSpotlight((s) => ({ ...s, active: false }))}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border p-5 transition-all duration-300 sm:p-6 ${
        project.flagship
          ? "border-[#F97316]/50 bg-[#111111]"
          : "border-[#26221c] bg-[#111111]"
      } ${
        highlighted
          ? "ring-2 ring-[#F97316] border-[#F97316]"
          : "hover:border-[#F97316]/55"
      }`}
    >
      {/* Subtle warm spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, rgba(249,115,22,0.08), transparent 65%)`,
        }}
      />

      <div className="relative z-10 flex flex-1 flex-col">
        {/* Top metadata row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-[#2f2922] bg-[#0a0a0a] px-2 py-1 font-mono text-[11px] font-bold text-[#F97316]">
              {project.runId}
            </span>

            {project.flagship && (
              <span className="inline-flex items-center gap-1 rounded-md border border-[#F97316]/40 bg-[#F97316]/12 px-2 py-1 font-mono text-[10px] font-semibold text-[#F97316]">
                <Star className="h-3 w-3" aria-hidden="true" />
                FLAGSHIP
              </span>
            )}

            {isTeam && (
              <span className="inline-flex items-center gap-1 rounded-md border border-[#F5EAD6]/30 bg-[#1a1814] px-2 py-1 font-mono text-[10px] font-semibold text-[#F5EAD6]">
                <Users className="h-3 w-3 text-[#F97316]" aria-hidden="true" />
                TEAM PROJECT · SIH
              </span>
            )}

            {isSolo && (
              <span className="inline-flex items-center gap-1 rounded-md border border-[#F5EAD6]/25 bg-[#1a1814] px-2 py-1 font-mono text-[10px] font-semibold text-[#F5EAD6]">
                <UserCheck className="h-3 w-3 text-[#F97316]" aria-hidden="true" />
                SOLO BUILD · 94 COMMITS
              </span>
            )}
          </div>

          <MiniSparkline points={project.sparkline} flagship={project.flagship} />
        </div>

        {/* Title & subtitle */}
        <div className="mt-4">
          <h3 className="font-display text-2xl font-bold tracking-tight text-[#F5EAD6]">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-xs text-[#CFC0A6]">
            {project.subtitle}
          </p>
        </div>

        {/* Problem -> Build -> Result summary */}
        <div className="mt-4 space-y-2.5 text-sm leading-relaxed">
          <p className="text-[#CFC0A6]">
            <span className="mr-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F97316]">
              Problem:
            </span>
            {project.problem}
          </p>
          <p className="text-[#F5EAD6]/92">
            <span className="mr-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F5EAD6]">
              Build:
            </span>
            {project.build}
          </p>
          <p className="text-[#F5EAD6]/92">
            <span className="mr-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#CFC0A6]">
              Result:
            </span>
            {project.result}
          </p>
        </div>

        {/* Expandable case-study details */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="mt-4 rounded-xl border border-[#26221c] bg-[#0a0a0a] p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#B8A98F]">
                  Experiment Run Telemetry
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {project.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-lg border border-[#26221c] bg-[#111111] px-2.5 py-2"
                    >
                      <p className="font-mono text-xs font-bold text-[#F5EAD6]">
                        {m.value}
                      </p>
                      <p className="font-mono text-[10px] text-[#B8A98F]">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 font-mono text-[11px] text-[#F5EAD6]/85">
                  <span className="text-[#B8A98F]">ownership: </span>
                  {project.ownershipNote}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tags */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-[#2a251e] bg-[#0a0a0a] px-2.5 py-1 font-mono text-[11px] text-[#F5EAD6]/90"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-2">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-[#F97316] px-5 py-2 font-mono text-xs font-bold text-[#050505] transition hover:bg-[#fb923c]"
          >
            <span>Live Demo</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#F5EAD6]/55 bg-transparent px-4 py-2 font-mono text-xs font-semibold text-[#F5EAD6] transition hover:border-[#F97316] hover:text-[#F97316]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-[#3a332a] bg-transparent px-4 py-2 font-mono text-xs text-[#CFC0A6] transition hover:border-[#F97316] hover:text-[#F97316]"
          >
            <span>{expanded ? "Hide Details" : "How it's scoped"}</span>
            {expanded ? (
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </motion.article>
  );
}
