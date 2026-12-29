"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { PROJECTS } from "@/content";
import { ProjectCard } from "./ProjectCard";

type Filter = "All" | "AI-ML" | "Full-Stack" | "Community";

const FILTERS: Filter[] = ["All", "AI-ML", "Full-Stack", "Community"];

interface ProjectGridProps {
  selectedSkill: string | null;
  onClearSkill: () => void;
}

export function ProjectGrid({ selectedSkill, onClearSkill }: ProjectGridProps) {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const filteredProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category.includes(activeFilter));

  const matchingCount = selectedSkill
    ? PROJECTS.filter((p) => p.skillsUsed.includes(selectedSkill)).length
    : 0;

  return (
    <section
      id="work"
      className="scroll-mt-20 border-b border-[#221e19] bg-[#050505] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
              01 // SELECTED WORK
            </p>
            <h2 className="mt-2 font-condensed text-[clamp(2.4rem,5vw,3.8rem)] uppercase leading-[0.95] tracking-[0.01em] text-[#F5EAD6]">
              Experiment Runs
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
                  className={`relative min-h-[42px] rounded-full px-4 py-2 font-mono text-xs font-semibold transition ${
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
              className="inline-flex items-center gap-1 rounded-full border border-[#3a332a] bg-[#050505] px-3 py-1.5 text-[11px] font-semibold text-[#F5EAD6] transition hover:border-[#F97316] hover:text-[#F97316]"
            >
              <X className="h-3 w-3" aria-hidden="true" />
              Clear highlight
            </button>
          </div>
        )}

        {/* Cards grid */}
        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const isMatch = selectedSkill
                ? project.skillsUsed.includes(selectedSkill)
                : false;
              const isDimmed = selectedSkill ? !isMatch : false;

              return (
                <ProjectCard
                  key={project.id}
                  project={project}
                  highlighted={isMatch}
                  dimmed={isDimmed}
                />
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
