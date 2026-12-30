"use client";

import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/content";
import { useBuilder } from "./BuilderContext";
import { useSectionBuild } from "./useSectionBuild";

export function Education() {
  const { moveCursorToElement, scheduleCursorStep, exitCursors, cursorsEnabled } = useBuilder();

  const { ref, building, progress } = useSectionBuild({
    durationMs: 880,
    onBuildStart: (el, gen) => {
      if (!cursorsEnabled) return;
      const bars = el.querySelector("[data-edu-bars]");
      moveCursorToElement("supabase", bars, { anchorX: 0.25, anchorY: 0.0, offsetY: -16, durationMs: 220 });
      scheduleCursorStep(() => {
        moveCursorToElement("supabase", bars, { anchorX: 0.9, anchorY: 0.0, offsetY: -16, durationMs: 260 });
      }, 260, gen);
      scheduleCursorStep(() => exitCursors(), 820, gen);
    },
  });

  return (
    <section
      id="education"
      ref={ref}
      className="scroll-mt-20 border-b border-[#221e19] bg-[#050505] py-7 sm:py-9"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
          08 // ACADEMICS
        </p>
        <h2 className="mt-1.5 font-condensed text-[clamp(2.1rem,4vw,3.1rem)] uppercase leading-[0.96] tracking-[0.01em] text-[#F5EAD6]">
          Education
        </h2>

        <div className="mt-5 rounded-3xl border border-[#26221c] bg-[#111111] p-6 sm:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F97316]/45 bg-[#F97316]/12 text-[#F97316]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#F5EAD6] sm:text-2xl">
                  {EDUCATION.institution}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#F97316] sm:text-sm">
                  {EDUCATION.degree}
                </p>
                <p className="mt-1.5 text-sm text-[#CFC0A6]">
                  Focus: {EDUCATION.focus}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#F97316]/40 bg-[#0a0a0a] px-5 py-3 text-left lg:text-right">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#CFC0A6]">
                Cumulative GPA
              </p>
              <p className="font-display text-3xl font-bold text-[#F5EAD6]">
                {EDUCATION.cgpa}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 border-t border-[#221e19] pt-6 md:grid-cols-2">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#CFC0A6]">
                Semester Progression
              </p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {EDUCATION.semesters.map((sem) => (
                  <div
                    key={sem.label}
                    className="rounded-xl border border-[#26221c] bg-[#0a0a0a] p-4"
                  >
                    <p className="font-display text-2xl font-bold text-[#F5EAD6]">
                      {sem.value}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#CFC0A6]">
                      {sem.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div data-edu-bars>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#CFC0A6]">
                Best Semester 2 Marks
              </p>
              <div className="mt-3 space-y-2.5">
                {EDUCATION.bestMarks.map((mark, idx) => {
                  const barP = Math.max(0, Math.min(1, (progress - idx * 0.08) / 0.58));
                  const barEase = 1 - Math.pow(1 - barP, 3);
                  return (
                    <div
                      key={mark.subject}
                      className="overflow-hidden rounded-xl border border-[#26221c] bg-[#0a0a0a] px-4 py-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-[#F5EAD6]">{mark.subject}</span>
                        <span className="font-mono text-sm font-bold text-[#F97316]">{mark.score}/100</span>
                      </div>
                      <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-[#1c1a16]">
                        <div className="h-full rounded-full bg-[#F97316]" style={{ width: `${mark.score * barEase}%` }} />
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
