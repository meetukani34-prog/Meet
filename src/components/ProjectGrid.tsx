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
      className="scroll-mt-20 border-b border-slate-800/80 bg-[#0a0e14] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">
              01 // SELECTED WORK
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.2rem)] font-bold tracking-tight text-white">
              Experiment Runs
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-300 sm:text-base">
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
                  className={`relative min-h-[42px] rounded-xl px-4 py-2 font-mono text-xs font-semibold transition ${
                    active
                      ? "bg-cyan-400 text-slate-950"
                      : "border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-cyan-400/50 hover:text-white"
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
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-lime-400/40 bg-lime-400/10 px-4 py-3 font-mono text-xs text-lime-200">
            <span>
              Highlighting projects using{" "}
              <strong className="text-lime-300">{selectedSkill}</strong> (
              {matchingCount} match{matchingCount === 1 ? "" : "es"})
            </span>
            <button
              type="button"
              onClick={onClearSkill}
              className="inline-flex items-center gap-1 rounded-lg border border-lime-400/40 bg-slate-950/60 px-2.5 py-1.5 text-[11px] font-semibold text-lime-200 transition hover:bg-slate-900"
            >
              <X className="h-3 w-3" aria-hidden="true" />
              Clear highlight
            </button>
          </div>
        )}

        {/* Cards grid */}
        <motion.div
          layout
          className="mt-10 grid gap-6 md:grid-cols-2"
        >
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
