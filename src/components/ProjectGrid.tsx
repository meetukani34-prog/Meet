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
  const { moveCursorToElement, scheduleCursorStep, exitCursors, cursorsEnabled } = useBuilder();

  const { ref, building, progress } = useSectionBuild({
    durationMs: 1050,
    threshold: 0.14,
    onBuildStart: (el, gen) => {
      if (!cursorsEnabled) return;
      const heading = el.querySelector("h2");
      const cards = el.querySelectorAll("article");
      // Gutter-safe top corners — NEVER sit over readable card text!
      moveCursorToElement("python", heading, { anchorX: 0.85, anchorY: 0.0, offsetY: -18, durationMs: 220 });
      if (cards[0]) moveCursorToElement("pandas", cards[0], { anchorX: 0.9, anchorY: 0.0, offsetY: -16, durationMs: 260 });
      if (cards[1]) moveCursorToElement("react", cards[1], { anchorX: 0.08, anchorY: 0.0, offsetY: -16, durationMs: 280 });
      scheduleCursorStep(() => {
        if (cards[2]) moveCursorToElement("supabase", cards[2], { anchorX: 0.86, anchorY: 0.0, offsetY: -16, durationMs: 250 });
        if (cards[3]) moveCursorToElement("gemini", cards[3], { anchorX: 0.12, anchorY: 0.0, offsetY: -16, durationMs: 260 });
      }, 320, gen);
      scheduleCursorStep(() => {
        exitCursors();
      }, 980, gen);
    },
  });

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category.includes(activeFilter));

  const matchingCount = selectedSkill
    ? PROJECTS.filter((p) => p.skillsUsed.includes(selectedSkill)).length
    : 0;

  const headingP = Math.min(1, progress / 0.36);
  const headingEase = 1 - Math.pow(1 - headingP, 3);

  return (
    <section
      id="work"
      ref={ref}
      className="scroll-mt-20 border-b border-[#221e19] bg-[#050505] py-7 sm:py-9"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-3 border-b border-[#1d1a15] pb-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
              01 // SELECTED WORK
            </p>
            <h2
              className="relative mt-1.5 inline-block font-condensed text-[clamp(2.1rem,4vw,3.1rem)] uppercase leading-[0.96] tracking-[0.01em] text-[#F5EAD6] will-change-transform"
              style={
                building
                  ? {
                      transform: `translate3d(${(1 - headingEase) * -28}px, 0, 0)`,
                      opacity: Math.max(0.8, headingEase),
                    }
                  : undefined
              }
            >
              Experiment Runs
              <SectionOutline active={building && progress < 0.42} label="work" />
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-[#CFC0A6]">
              3 live deployed products + 1 updating (source on GitHub), framed as problem → build → result. Only SARVAM-X is solo-built; AyurCTMS is a Smart India Hackathon team project.
            </p>
          </div>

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
                  className={`min-h-[38px] cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition ${
                    active
                      ? "bg-[#F97316] text-[#050505]"
                      : "border border-[#2a251e] bg-[#111111] text-[#CFC0A6] hover:border-[#F97316]/60 hover:text-[#F5EAD6]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {selectedSkill && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#F97316]/45 bg-[#111111] px-4 py-2.5 font-mono text-xs text-[#F5EAD6]">
            <span>
              Highlighting projects using <strong className="text-[#F97316]">{selectedSkill}</strong> ({matchingCount} match{matchingCount === 1 ? "" : "es"})
            </span>
            <button
              type="button"
              onClick={onClearSkill}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#3a332a] bg-[#050505] px-3 py-1 text-[11px] font-semibold text-[#F5EAD6] transition hover:border-[#F97316] hover:text-[#F97316]"
            >
              <X className="h-3 w-3" aria-hidden="true" />
              Clear highlight
            </button>
          </div>
        )}

        {/* Flagship SARVAM-X spans full width; other 3 form balanced 3-col row on large desktop */}
        <motion.div layout className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isMatch = selectedSkill ? project.skillsUsed.includes(selectedSkill) : false;
              const isDimmed = selectedSkill ? !isMatch : false;

              const start = 0.08 + idx * 0.11;
              const localP = Math.max(0, Math.min(1, (progress - start) / 0.42));
              const ease = 1 - Math.pow(1 - localP, 3);
              const fromX = idx % 2 === 0 ? -34 : 34;
              const cardOutline = building && localP > 0.05 && localP < 0.92;

              return (
                <div
                  key={project.id}
                  className={`relative flex will-change-transform ${
                    project.flagship && activeFilter === "All"
                      ? "md:col-span-2 lg:col-span-3"
                      : ""
                  }`}
                  style={
                    building
                      ? {
                          transform: `translate3d(${(1 - ease) * fromX}px, ${(1 - ease) * 14}px, 0)`,
                          opacity: Math.max(0.55, ease),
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
