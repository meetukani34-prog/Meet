"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SKILL_GROUPS } from "@/content";

type SkillTab = "All" | "Data & AI" | "Web" | "Platforms";
const TABS: SkillTab[] = ["All", "Data & AI", "Web", "Platforms"];

interface ToolboxProps {
  selectedSkill: string | null;
  onSelectSkill: (skillName: string) => void;
}

export function Toolbox({ selectedSkill, onSelectSkill }: ToolboxProps) {
  const [activeTab, setActiveTab] = useState<SkillTab>("All");

  const visibleGroups =
    activeTab === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === activeTab);

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-b border-slate-800/80 bg-[#0a0e14] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">
              06 // TOOLBOX
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.1rem)] font-bold tracking-tight text-white">
              Skills &amp; Stack
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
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
                  className={`min-h-[42px] rounded-xl px-4 py-2 font-mono text-xs font-semibold transition ${
                    active
                      ? "bg-cyan-400 text-slate-950"
                      : "border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-cyan-400/50 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl border border-slate-800 bg-[#0f151f] p-5 sm:p-6"
            >
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-300">
                {group.label}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const hasProjects = skill.projects.length > 0;
                  const isSelected = selectedSkill === skill.name;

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
                          ? "border-lime-400 bg-lime-400/20 text-lime-200"
                          : hasProjects
                          ? "border-slate-700 bg-slate-900/90 text-slate-100 hover:border-cyan-400/70 hover:text-cyan-200 cursor-pointer"
                          : "border-slate-800 bg-slate-950/50 text-slate-300 cursor-default"
                      }`}
                    >
                      <span>{skill.name}</span>
                      {skill.note && (
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-amber-300">
                          {skill.note}
                        </span>
                      )}
                      {hasProjects && (
                        <span className="inline-flex items-center text-[10px] text-cyan-300">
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
