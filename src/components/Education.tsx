"use client";

import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/content";
import { useBuilder } from "./BuilderContext";
import { useSectionBuild } from "./useSectionBuild";

export function Education() {
  const { moveCursorToElement, sendToIdleMargins, cursorsEnabled } = useBuilder();

  const { ref, building, progress } = useSectionBuild({
    durationMs: 950,
    onBuildStart: (el) => {
      if (!cursorsEnabled) return;
      const bars = el.querySelector("[data-edu-bars]");
      moveCursorToElement("supabase", bars, { anchorX: 0.25, anchorY: 0.35, durationMs: 260 });
      window.setTimeout(() => {
        moveCursorToElement("supabase", bars, { anchorX: 0.92, anchorY: 0.8, durationMs: 360 });
      }, 320);
      window.setTimeout(() => sendToIdleMargins(), 920);
    },
  });

  const numP = building ? 1 - Math.pow(1 - Math.min(1, progress / 0.62), 3) : 1;
  const cgpaText = `${(8.15 * numP).toFixed(2)}/10`;
  const semVals = [
    (7.65 * numP).toFixed(2),
    (8.65 * numP).toFixed(2),
  ];

  return (
    <section
      id="education"
      ref={ref}
      className="scroll-mt-20 border-b border-[#221e19] bg-[#050505] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
          08 // ACADEMICS
        </p>
        <h2 className="mt-2 font-condensed text-[clamp(2.4rem,5vw,3.8rem)] uppercase leading-[0.95] tracking-[0.01em] text-[#F5EAD6]">
          Education
        </h2>

        <div className="mt-8 rounded-3xl border border-[#26221c] bg-[#111111] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/45 bg-[#F97316]/12 text-[#F97316]">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-[#F5EAD6]">
                  {EDUCATION.institution}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#F97316] sm:text-sm">
                  {EDUCATION.degree}
                </p>
                <p className="mt-2 text-sm text-[#CFC0A6]">
                  Focus: {EDUCATION.focus}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#F97316]/40 bg-[#0a0a0a] px-5 py-3 text-left lg:text-right">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#CFC0A6]">
                Cumulative GPA
              </p>
              <p className="font-display text-3xl font-bold text-[#F5EAD6]">
                {cgpaText}
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 border-t border-[#221e19] pt-8 md:grid-cols-2">
            {/* Semester GPAs */}
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#CFC0A6]">
                Semester Progression
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {EDUCATION.semesters.map((sem, idx) => (
                  <div
                    key={sem.label}
                    className="rounded-xl border border-[#26221c] bg-[#0a0a0a] p-4"
                  >
                    <p className="font-display text-2xl font-bold text-[#F5EAD6]">
                      {semVals[idx]}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#CFC0A6]">
                      {sem.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Best Semester 2 Marks with animated handle-grow bars */}
            <div data-edu-bars>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#CFC0A6]">
                Best Semester 2 Marks
              </p>
              <div className="mt-4 space-y-2.5">
                {EDUCATION.bestMarks.map((mark, idx) => {
                  const barP = Math.max(0, Math.min(1, (progress - idx * 0.08) / 0.6));
                  const barEase = 1 - Math.pow(1 - barP, 3);
                  return (
                    <div
                      key={mark.subject}
                      className="overflow-hidden rounded-xl border border-[#26221c] bg-[#0a0a0a] px-4 py-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-[#F5EAD6]">
                          {mark.subject}
                        </span>
                        <span className="font-mono text-sm font-bold text-[#F97316]">
                          {Math.round(mark.score * numP)}/100
                        </span>
                      </div>
                      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#1c1a16]">
                        <div
                          className="h-full rounded-full bg-[#F97316]"
                          style={{ width: `${mark.score * barEase}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
