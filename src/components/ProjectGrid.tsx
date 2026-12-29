"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { PROJECTS } from "@/content";
import { ProjectCard } from "./ProjectCard";
import { useBuilder } from "./BuilderContext";
import { useSectionBuild } from "./useSectionBuild";
import { SectionOutline } from "./SectionOutline";

type Filter = "All" | "AI-ML" | "Full-Stack" | "Community";
const FILTERS: Filter[] = ["All", "AI-ML", "Full-Stack", "Community"];

interface ProjectGridProps {
  selectedSkill: string | null;
  onClearSkill: () => void;
}

export function ProjectGrid({ selectedSkill, onClearSkill }: ProjectGridProps) {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const { moveCursorToElement, sendToIdleMargins, cursorsEnabled } = useBuilder();

  const { ref, building, progress } = useSectionBuild({
    durationMs: 1150,
    onBuildStart: (el) => {
      if (!cursorsEnabled) return;
      const heading = el.querySelector("h2");
      const cards = el.querySelectorAll("article");
      moveCursorToElement("python", heading, { anchorX: 0.72, anchorY: 0.5, durationMs: 280 });
      if (cards[0]) {
        moveCursorToElement("pandas", cards[0], { anchorX: 0.78, anchorY: 0.25, durationMs: 320 });
      }
      if (cards[1]) {
        moveCursorToElement("react", cards[1], { anchorX: 0.24, anchorY: 0.35, durationMs: 340 });
      }
      window.setTimeout(() => {
        if (cards[0]) moveCursorToElement("pandas", cards[0].querySelector("a"), { durationMs: 280, click: true });
        if (cards[2]) moveCursorToElement("supabase", cards[2], { anchorX: 0.65, anchorY: 0.3, durationMs: 320 });
        if (cards[3]) moveCursorToElement("gemini", cards[3], { anchorX: 0.35, anchorY: 0.3, durationMs: 340 });
      }, 420);
      window.setTimeout(() => {
        if (cards[1]) moveCursorToElement("react", cards[1].querySelector("a"), { durationMs: 260, click: true });
        sendToIdleMargins(["python", "pandas", "supabase", "gemini"]);
      }, 860);
      window.setTimeout(() => {
        sendToIdleMargins(["react"]);
      }, 1150);
    },
  });

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category.includes(activeFilter));

  const matchingCount = selectedSkill
    ? PROJECTS.filter((p) => p.skillsUsed.includes(selectedSkill)).length
    : 0;

  const headingP = Math.min(1, progress / 0.38);
  const headingEase = 1 - Math.pow(1 - headingP, 3);

  return (
    <section
      id="work"
      ref={ref}
      className="scroll-mt-20 border-b border-[#221e19] bg-[#050505] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
              01 // SELECTED WORK
            </p>
            <h2
              className="relative mt-2 inline-block font-condensed text-[clamp(2.4rem,5vw,3.8rem)] uppercase leading-[0.95] tracking-[0.01em] text-[#F5EAD6] will-change-transform"
              style={
                building
                  ? {
                      transform: `translate3d(${(1 - headingEase) * -42}px, 0, 0)`,
                      opacity: Math.max(0.15, headingEase),
                    }
                  : undefined
              }
            >
              Experiment Runs
              <SectionOutline active={building && progress < 0.45} label="section.work" />
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#CFC0A6] sm:text-base">
              Live, deployed products framed as problem → build → result. Every
              ownership badge is honest: only SARVAM-X is solo-built; AyurCTMS is
              a Smart India Hackathon team project.
            </p>
          </div>

          {/* Filter tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative min-h-[42px] cursor-pointer rounded-full px-4 py-2 font-mono text-xs font-semibold transition ${
                    active
                      ? "bg-[#F97316] text-[#050505]"
                      : "border border-[#2a251e] bg-[#111111] text-[#B8A98F] hover:border-[#F97316]/60 hover:text-[#F5EAD6]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active skill highlight banner */}
        {selectedSkill && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#F97316]/45 bg-[#111111] px-4 py-3 font-mono text-xs text-[#F5EAD6]">
            <span>
              Highlighting projects using{" "}
              <strong className="text-[#F97316]">{selectedSkill}</strong> (
              {matchingCount} match{matchingCount === 1 ? "" : "es"})
            </span>
            <button
              type="button"
              onClick={onClearSkill}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#3a332a] bg-[#050505] px-3 py-1.5 text-[11px] font-semibold text-[#F5EAD6] transition hover:border-[#F97316] hover:text-[#F97316]"
            >
              <X className="h-3 w-3" aria-hidden="true" />
              Clear highlight
            </button>
          </div>
        )}

        {/* Cards grid */}
        <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isMatch = selectedSkill
                ? project.skillsUsed.includes(selectedSkill)
                : false;
              const isDimmed = selectedSkill ? !isMatch : false;

              const start = 0.1 + idx * 0.12;
              const localP = Math.max(0, Math.min(1, (progress - start) / 0.45));
              const ease = 1 - Math.pow(1 - localP, 3);
              const fromX = idx % 2 === 0 ? -36 : 36;
              const cardOutline = building && localP > 0.05 && localP < 0.92;

              return (
                <div
                  key={project.id}
                  className="relative flex will-change-transform"
                  style={
                    building
                      ? {
                          transform: `translate3d(${(1 - ease) * fromX}px, ${(1 - ease) * 14}px, 0)`,
                          opacity: Math.max(0.08, ease),
                        }
                      : undefined
                  }
                >
                  <div className="flex w-full [&>article]:w-full">
                    <ProjectCard
                      project={project}
                      highlighted={isMatch}
                      dimmed={isDimmed}
                    />
                  </div>
                  <SectionOutline active={cardOutline} label={project.runId} />
                </div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
