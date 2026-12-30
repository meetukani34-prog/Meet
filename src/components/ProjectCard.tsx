"use client";

import { useState, type MouseEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, ChevronUp, Users, UserCheck, Star, QrCode, Clock } from "lucide-react";
import type { Project } from "@/content";

interface ProjectCardProps {
  project: Project;
  highlighted?: boolean;
  dimmed?: boolean;
}

function ProjectThumbnail({ project }: { project: Project }) {
  if (project.thumbnail) {
    return (
      <div
        className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border bg-[#0a0a0a]"
        style={{ borderColor: `${project.accentColor}40` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.thumbnail}
          alt={`${project.title} live preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/45 via-transparent to-transparent"
        />
      </div>
    );
  }

  // Honest branded preview for Universal Health QR while live Vercel deployment returns 500
  return (
    <div
      className="relative flex aspect-[16/9] w-full flex-col items-center justify-center overflow-hidden rounded-xl border bg-gradient-to-br from-[#1b1610] via-[#120f0b] to-[#0b0907] p-6"
      style={{ borderColor: `${project.accentColor}45` }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at 50% 42%, ${project.accentColor}26, transparent 68%)`,
        }}
      />
      <div
        className="relative flex h-16 w-16 items-center justify-center rounded-2xl border bg-[#111111]"
        style={{ borderColor: `${project.accentColor}70` }}
      >
        <QrCode className="h-8 w-8" style={{ color: project.accentColor }} aria-hidden="true" />
      </div>
      <p className="relative mt-3 font-mono text-xs font-semibold tracking-wider text-[#F5EAD6]">
        {project.title}
      </p>
      <p className="relative mt-1 inline-flex items-center gap-1 rounded-full border border-[#D4A373]/40 bg-[#050505]/70 px-2.5 py-0.5 font-mono text-[10px] text-[#D4A373]">
        <Clock className="h-3 w-3" aria-hidden="true" />
        Live preview updating · source on GitHub
      </p>
    </div>
  );
}

export function ProjectCard({ project, highlighted = false, dimmed = false }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const isTeam = project.id === "ayurctms";
  const isSolo = project.id === "sarvam-x";
  const isLive = project.liveStatus === "live";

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
      initial={false}
      animate={{ opacity: dimmed ? 0.35 : 1 }}
      transition={{ duration: 0.22 }}
      onMouseMove={onMouseMove}
      onMouseLeave={() => setSpotlight((s) => ({ ...s, active: false }))}
      style={{
        borderTopColor: project.accentColor,
        borderTopWidth: "2px",
        boxShadow: highlighted
          ? `0 0 0 2px ${project.accentColor}, 0 0 36px -14px ${project.accentColor}75`
          : `0 0 30px -20px ${project.accentColor}65`,
      }}
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-[#111111] p-5 transition-all duration-300 ${
        highlighted ? "border-[#F97316]" : "border-[#2a251e] hover:border-[#F97316]/60"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${spotlight.x}% ${spotlight.y}%, ${project.accentColor}1c, transparent 65%)`,
        }}
      />

      <div
        className={`relative z-10 flex flex-1 flex-col gap-5 ${
          project.flagship ? "lg:grid lg:grid-cols-12 lg:items-center lg:gap-7" : ""
        }`}
      >
        {/* Thumbnail */}
        <div className={project.flagship ? "lg:col-span-6" : ""}>
          <ProjectThumbnail project={project} />
        </div>

        {/* Content */}
        <div className={`flex flex-1 flex-col ${project.flagship ? "lg:col-span-6" : ""}`}>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold"
              style={{
                color: project.accentColor,
                borderColor: `${project.accentColor}55`,
                backgroundColor: `${project.accentColor}14`,
              }}
            >
              {project.runId}
            </span>

            {project.flagship && (
              <span className="inline-flex items-center gap-1 rounded-md border border-[#F97316]/55 bg-[#F97316]/16 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#F97316]">
                <Star className="h-3 w-3" aria-hidden="true" />
                FLAGSHIP
              </span>
            )}

            {isTeam && (
              <span className="inline-flex items-center gap-1 rounded-md border border-[#FB923C]/45 bg-[#FB923C]/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#F5EAD6]">
                <Users className="h-3 w-3 text-[#FB923C]" aria-hidden="true" />
                TEAM PROJECT · SIH
              </span>
            )}

            {isSolo && (
              <span className="inline-flex items-center gap-1 rounded-md border border-[#F5EAD6]/25 bg-[#1a1814] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#F5EAD6]">
                <UserCheck className="h-3 w-3 text-[#F97316]" aria-hidden="true" />
                SOLO BUILD · 94 COMMITS
              </span>
            )}

            {!isLive && (
              <span className="inline-flex items-center gap-1 rounded-md border border-[#D4A373]/45 bg-[#D4A373]/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#D4A373]">
                <Clock className="h-3 w-3" aria-hidden="true" />
                UPDATING
              </span>
            )}
          </div>

          <h3
            className={`mt-3 font-display font-bold tracking-tight ${project.flagship ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"}`}
            style={{ color: project.accentColor }}
          >
            {project.title}
          </h3>
          <p className="mt-0.5 font-mono text-xs text-[#CFC0A6]">
            {project.subtitle}
          </p>

          <div className="mt-3 space-y-1.5 text-sm leading-relaxed">
            <p className="text-[#CFC0A6]">
              <span
                className="mr-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider"
                style={{ color: project.accentColor }}
              >
                Problem:
              </span>
              {project.problem}
            </p>
            <p className="text-[#F5EAD6]/92">
              <span className="mr-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F5EAD6]">
                Build:
              </span>
              {project.build}
            </p>
            <p className="text-[#F5EAD6]/92">
              <span className="mr-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#CFC0A6]">
                Result:
              </span>
              {project.result}
            </p>
          </div>

          <AnimatePresence initial={false}>
            {expanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="mt-3 rounded-xl border border-[#26221c] bg-[#0a0a0a] p-3.5">
                  <div className="grid grid-cols-3 gap-2">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="rounded-lg border border-[#26221c] bg-[#111111] px-2.5 py-2">
                        <p className="font-mono text-xs font-bold text-[#F5EAD6]">{m.value}</p>
                        <p className="font-mono text-[10px] text-[#CFC0A6]">{m.label}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-2.5 font-mono text-[11px] text-[#CFC0A6]">
                    ownership: <span className="text-[#F5EAD6]">{project.ownershipNote}</span>
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-3.5 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border px-2 py-0.5 font-mono text-[10px]"
                style={{
                  borderColor: `${project.accentColor}40`,
                  backgroundColor: `${project.accentColor}10`,
                  color: "#F5EAD6",
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
            {isLive ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#F97316] px-4 py-2 font-mono text-xs font-bold text-[#050505] transition hover:bg-[#fb923c]"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : (
              <span
                aria-disabled="true"
                title="Live Vercel deployment is currently being updated"
                className="inline-flex min-h-[40px] cursor-not-allowed items-center gap-1.5 rounded-full border border-[#D4A373]/40 bg-[#1a1611] px-4 py-2 font-mono text-xs font-semibold text-[#D4A373]"
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Demo Updating</span>
              </span>
            )}

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#F5EAD6]/50 bg-transparent px-4 py-2 font-mono text-xs font-semibold text-[#F5EAD6] transition hover:border-[#F97316] hover:text-[#F97316]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-full border border-[#3a332a] bg-transparent px-3.5 py-2 font-mono text-[11px] text-[#CFC0A6] transition hover:border-[#F97316] hover:text-[#F97316]"
            >
              <span>{expanded ? "Hide Details" : "Details"}</span>
              {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
