"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SKILL_GROUPS } from "@/content";
import { useBuilder } from "./BuilderContext";
import { useSectionBuild } from "./useSectionBuild";
import { SectionOutline } from "./SectionOutline";

type SkillTab = "All" | "Data & AI" | "Web" | "Platforms";
const TABS: SkillTab[] = ["All", "Data & AI", "Web", "Platforms"];

interface ToolboxProps {
  selectedSkill: string | null;
  onSelectSkill: (skillName: string) => void;
}

export function Toolbox({ selectedSkill, onSelectSkill }: ToolboxProps) {
  const [activeTab, setActiveTab] = useState<SkillTab>("All");
  const { moveCursorToElement, exitCursors, cursorsEnabled } = useBuilder();

  const { ref, building, progress } = useSectionBuild({
    durationMs: 980,
    onBuildStart: (el) => {
      if (!cursorsEnabled) return;
      const heading = el.querySelector("h2");
      const cards = el.querySelectorAll("[data-skill-card]");
      if (heading) moveCursorToElement("python", heading, { anchorX: 0.78, anchorY: 0.5, durationMs: 240 });
      if (cards[0]) moveCursorToElement("pandas", cards[0], { anchorX: 0.45, anchorY: 0.42, durationMs: 260, click: true });
      if (cards[1]) moveCursorToElement("react", cards[1], { anchorX: 0.52, anchorY: 0.42, durationMs: 270, click: true });
      if (cards[2]) moveCursorToElement("supabase", cards[2], { anchorX: 0.44, anchorY: 0.42, durationMs: 280, click: true });
      window.setTimeout(() => {
        if (cards[0]) moveCursorToElement("python", cards[0], { anchorX: 0.72, anchorY: 0.72, durationMs: 240, click: true });
        if (cards[1]) moveCursorToElement("gemini", cards[1], { anchorX: 0.72, anchorY: 0.72, durationMs: 250, click: true });
      }, 320);
      window.setTimeout(() => exitCursors(), 900);
    },
  });

  const visibleGroups =
    activeTab === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeTab);

  let chipGlobalIdx = 0;

  return (
    <section
      id="skills"
      ref={ref}
      className="scroll-mt-20 border-b border-[#221e19] bg-[#050505] py-7 sm:py-9"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
              06 // TOOLBOX
            </p>
            <h2 className="relative mt-1.5 inline-block font-condensed text-[clamp(2.1rem,4vw,3.1rem)] uppercase leading-[0.96] tracking-[0.01em] text-[#F5EAD6]">
              Skills &amp; Stack
              <SectionOutline active={building && progress < 0.72} label="skills" />
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#CFC0A6] sm:text-base">
              No fake percentage bars. Click any skill that links to shipped
              experiments to highlight those projects above.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-2"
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
                  className={`min-h-[42px] cursor-pointer rounded-full px-4 py-2 font-mono text-xs font-semibold transition ${
                    active
                      ? "bg-[#F97316] text-[#050505]"
                      : "border border-[#2a251e] bg-[#111111] text-[#B8A98F] hover:border-[#F97316]/60 hover:text-[#F5EAD6]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              data-skill-card
              className={`flex h-full flex-col rounded-2xl border bg-[#111111] p-5 transition-colors sm:p-6 ${
                building && progress < 0.8
                  ? "border-dashed border-[#F97316]/60"
                  : "border-[#26221c]"
              }`}
            >
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-[#F97316]">
                {group.label}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const hasProjects = skill.projects.length > 0;
                  const isSelected = selectedSkill === skill.name;
                  const idx = chipGlobalIdx++;
                  const p = Math.max(0, Math.min(1, (progress - idx * 0.022) / 0.24));
                  const ease = 1 - Math.pow(1 - p, 3);

                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => {
                        if (hasProjects) {
                          onSelectSkill(skill.name);
                          document
                            .querySelector("#work")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      title={
                        hasProjects
                          ? `Highlight ${skill.projects.length} project(s) using ${skill.name}`
                          : skill.note
                          ? `${skill.name} (${skill.note})`
                          : skill.name
                      }
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-xs transition ${
                        isSelected
                          ? "border-[#F97316] bg-[#F97316]/20 text-[#F5EAD6]"
                          : hasProjects
                          ? "cursor-pointer border-[#2f2922] bg-[#0a0a0a] text-[#F5EAD6] hover:border-[#F97316] hover:text-[#F97316]"
                          : "cursor-default border-[#221e19] bg-[#0a0a0a] text-[#CFC0A6]"
                      }`}
                      style={
                        building
                          ? {
                              opacity: Math.max(0.38, ease),
                              transform: `scale(${0.9 + ease * 0.1})`,
                            }
                          : undefined
                      }
                    >
                      <span>{skill.name}</span>
                      {skill.note && (
                        <span className="rounded bg-[#1a1814] px-1.5 py-0.5 text-[10px] text-[#F97316]">
                          {skill.note}
                        </span>
                      )}
                      {hasProjects && (
                        <span className="inline-flex items-center text-[10px] text-[#F97316]">
                          {skill.projects.length}
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
