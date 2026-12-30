"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, SKILL_GROUPS } from "@/content";
import { useBuilder } from "./BuilderContext";
import { useSectionBuild } from "./useSectionBuild";
import { SectionOutline } from "./SectionOutline";

type SkillTab = "All" | "Data & AI" | "Web" | "Platforms";
const TABS: SkillTab[] = ["All", "Data & AI", "Web", "Platforms"];

interface ElementSkill {
  symbol: string;
  name: string;
  groupId: Exclude<SkillTab, "All">;
  groupLabel: string;
  note?: string;
  fact?: string;
  projects: string[];
}

const SYMBOLS: Record<string, string> = {
  Python: "Py",
  NumPy: "Np",
  pandas: "Pd",
  "scikit-learn": "Sk",
  "Artificial Intelligence": "Ai",
  "Machine Learning": "Ml",
  "Generative AI": "Ga",
  HTML: "Ht",
  CSS: "Cs",
  JavaScript: "Js",
  TypeScript: "Ts",
  React: "Re",
  "Next.js": "Nx",
  FastAPI: "Fa",
  "Tailwind CSS": "Tw",
  Supabase: "Su",
  Firebase: "Fb",
  "Oracle Cloud Infrastructure": "Oc",
  Git: "Gi",
  GitHub: "Gh",
  "Google Gemini API": "Ge",
};

// Strictly verified notes pulled from portfolio data (education/certs)
const VERIFIED_FACTS: Record<string, string> = {
  Python: "Python Programming, Semester 2: 91/100",
  "scikit-learn": "Foundational level",
  "Oracle Cloud Infrastructure": "AI Foundations Associate — 98% (Dec 2026)",
};

// Match the 7x3 periodic layout order cleanly
const DISPLAY_ORDER = [
  "Python", "NumPy", "pandas", "scikit-learn", "Artificial Intelligence", "Machine Learning", "Generative AI",
  "HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "FastAPI",
  "Tailwind CSS", "Supabase", "Firebase", "Google Gemini API", "Oracle Cloud Infrastructure", "Git", "GitHub",
];

interface ToolboxProps {
  selectedSkill: string | null;
  onSelectSkill: (skillName: string) => void;
}

export function Toolbox({ selectedSkill, onSelectSkill }: ToolboxProps) {
  const [activeTab, setActiveTab] = useState<SkillTab>("All");
  const [inspectedName, setInspectedName] = useState<string>("Python");
  const { moveCursorToElement, scheduleCursorStep, exitCursors, cursorsEnabled } = useBuilder();

  const allElements = useMemo<ElementSkill[]>(() => {
    const map = new Map<string, ElementSkill>();
    for (const g of SKILL_GROUPS) {
      for (const s of g.skills) {
        map.set(s.name, {
          symbol: SYMBOLS[s.name] ?? s.name.slice(0, 2),
          name: s.name,
          groupId: g.id,
          groupLabel: g.label,
          note: s.note,
          fact: VERIFIED_FACTS[s.name],
          projects: s.projects,
        });
      }
    }
    const ordered: ElementSkill[] = [];
    for (const name of DISPLAY_ORDER) {
      const found = map.get(name);
      if (found) {
        ordered.push(found);
        map.delete(name);
      }
    }
    for (const rest of map.values()) ordered.push(rest);
    return ordered;
  }, []);

  const visibleElements =
    activeTab === "All"
      ? allElements
      : allElements.filter((el) => el.groupId === activeTab);

  const activeElement = useMemo(() => {
    const fromInspect = visibleElements.find((e) => e.name === inspectedName);
    if (fromInspect) return fromInspect;
    const fromSelected = selectedSkill
      ? visibleElements.find((e) => e.name === selectedSkill)
      : undefined;
    return fromSelected ?? visibleElements[0] ?? allElements[0];
  }, [allElements, inspectedName, selectedSkill, visibleElements]);

  const linkedProjects = useMemo(() => {
    if (!activeElement) return [];
    return PROJECTS.filter((p) => activeElement.projects.includes(p.id));
  }, [activeElement]);

  const { ref, building, progress } = useSectionBuild({
    durationMs: 960,
    onBuildStart: (el, gen) => {
      if (!cursorsEnabled) return;
      const heading = el.querySelector("h2");
      const grid = el.querySelector("[data-periodic-grid]");
      const panel = el.querySelector("[data-inspector-panel]");
      if (heading) moveCursorToElement("python", heading, { anchorX: 0.88, anchorY: 0.0, offsetY: -18, durationMs: 220 });
      if (grid) {
        moveCursorToElement("pandas", grid, { anchorX: 0.08, anchorY: 0.0, offsetY: -16, durationMs: 240 });
        moveCursorToElement("react", grid, { anchorX: 0.52, anchorY: 0.0, offsetY: -16, durationMs: 260 });
      }
      scheduleCursorStep(() => {
        if (panel) moveCursorToElement("supabase", panel, { anchorX: 0.5, anchorY: 0.0, offsetY: -16, durationMs: 240 });
      }, 280, gen);
      scheduleCursorStep(() => exitCursors(), 900, gen);
    },
  });

  const panelEase = 1 - Math.pow(1 - Math.max(0, Math.min(1, (progress - 0.15) / 0.5)), 3);

  return (
    <section
      id="skills"
      ref={ref}
      className="scroll-mt-20 border-b border-[#221e19] bg-[#050505] py-7 sm:py-9"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
              06 // TOOLBOX
            </p>
            <h2 className="relative mt-1.5 inline-block font-condensed text-[clamp(2.1rem,4vw,3.1rem)] uppercase leading-[0.96] tracking-[0.01em] text-[#F5EAD6]">
              Skills &amp; Stack
              <SectionOutline active={building && progress < 0.6} label="skills" />
            </h2>
          </div>

          <p className="font-mono text-xs text-[#CFC0A6] sm:text-sm">
            Pick an element to see where I have used it.
          </p>
        </div>

        {/* Sharp periodic-style filter tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="mt-5 flex flex-wrap gap-2"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab)}
                className={`min-h-[38px] cursor-pointer rounded-sm border px-4 py-1.5 font-mono text-xs font-semibold transition ${
                  active
                    ? "border-[#F97316] bg-[#F97316] text-[#050505]"
                    : "border-[#2f2922] bg-[#0a0a0a] text-[#CFC0A6] hover:border-[#F97316]/70 hover:text-[#F5EAD6]"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Periodic 7x3 element grid + live Inspector panel */}
        <div className="mt-5 grid items-start gap-5 lg:grid-cols-12">
          <div
            data-periodic-grid
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-5 lg:col-span-9 lg:grid-cols-7"
          >
            {visibleElements.map((el, idx) => {
              const isActive = activeElement?.name === el.name;
              const isHighlighted = selectedSkill === el.name;
              const p = Math.max(0, Math.min(1, (progress - idx * 0.02) / 0.25));
              const ease = 1 - Math.pow(1 - p, 3);

              return (
                <button
                  key={el.name}
                  type="button"
                  onClick={() => setInspectedName(el.name)}
                  onMouseEnter={() => setInspectedName(el.name)}
                  aria-pressed={isActive}
                  className={`group relative flex aspect-[1/1.05] cursor-pointer flex-col justify-between rounded-sm border p-3 text-left transition-all duration-150 ${
                    isActive
                      ? "border-[#F97316] bg-[#F97316] text-[#050505] shadow-[0_0_24px_-6px_rgba(249,115,22,0.55)]"
                      : isHighlighted
                      ? "border-[#F97316] bg-[#1a130d] text-[#F5EAD6]"
                      : "border-[#2f2922] bg-[#0c0c0c] text-[#F5EAD6] hover:border-[#F97316]/75 hover:bg-[#14120f]"
                  }`}
                  style={
                    building
                      ? {
                          opacity: Math.max(0.55, ease),
                          transform: `scale(${0.92 + ease * 0.08})`,
                        }
                      : undefined
                  }
                >
                  <div className="flex w-full items-start justify-between gap-1">
                    <span
                      className={`font-display text-2xl font-bold leading-none tracking-tight sm:text-[1.6rem] ${
                        isActive ? "text-[#050505]" : "text-[#F5EAD6]"
                      }`}
                    >
                      {el.symbol}
                    </span>
                    {el.projects.length > 0 && (
                      <span
                        className={`font-mono text-[10px] font-semibold leading-none ${
                          isActive ? "text-[#050505]/75" : "text-[#F97316]"
                        }`}
                      >
                        {el.projects.length}
                      </span>
                    )}
                  </div>

                  <span
                    className={`mt-2 line-clamp-2 font-mono text-[11px] leading-tight ${
                      isActive ? "font-semibold text-[#050505]" : "text-[#CFC0A6] group-hover:text-[#F5EAD6]"
                    }`}
                  >
                    {el.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Inspector Card */}
          <aside
            data-inspector-panel
            className="lg:sticky lg:top-24 lg:col-span-3"
            style={
              building
                ? {
                    opacity: Math.max(0.6, panelEase),
                    transform: `translate3d(${(1 - panelEase) * 20}px, 0, 0)`,
                  }
                : undefined
            }
          >
            {activeElement && (
              <div className="rounded-sm border border-[#F97316]/80 bg-[#0d0c0a] p-5 shadow-[0_0_32px_-16px_rgba(249,115,22,0.45)]">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F97316]">
                    {activeElement.groupId}
                  </span>
                  <span className="rounded-sm border border-[#F97316]/45 bg-[#F97316]/12 px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#F97316]">
                    {activeElement.symbol}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5EAD6]">
                  {activeElement.name}
                </h3>

                <p className="mt-2 font-mono text-xs leading-relaxed text-[#CFC0A6]">
                  {activeElement.fact
                    ? activeElement.fact
                    : linkedProjects.length > 0
                    ? `Used in ${linkedProjects.length} shipped project${linkedProjects.length === 1 ? "" : "s"}.`
                    : `${activeElement.groupLabel} — no public project tag linked yet.`}
                </p>

                {linkedProjects.length > 0 && (
                  <div className="mt-4 border-t border-[#26221c] pt-4">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#CFC0A6]">
                      Used in
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {linkedProjects.map((proj) => (
                        <a
                          key={proj.id}
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-sm border border-[#2f2922] bg-[#14120f] px-2.5 py-1 font-mono text-[11px] text-[#F5EAD6] transition hover:border-[#F97316] hover:text-[#F97316]"
                        >
                          <span>{proj.title}</span>
                          <ArrowUpRight className="h-3 w-3 text-[#F97316]" aria-hidden="true" />
                        </a>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        onSelectSkill(activeElement.name);
                        document
                          .querySelector("#work")
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="mt-3.5 inline-flex min-h-[38px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-sm bg-[#F97316] px-3 py-2 font-mono text-xs font-bold text-[#050505] transition hover:bg-[#fb923c]"
                    >
                      <span>Highlight in projects</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
