import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/content";

export function Education() {
  return (
    <section
      id="education"
      className="border-b border-slate-800/80 bg-[#0a0e14] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">
          08 // ACADEMICS
        </p>
        <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.1rem)] font-bold tracking-tight text-white">
          Education
        </h2>

        <div className="mt-10 rounded-3xl border border-slate-800 bg-[#0f151f] p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-400/12 text-cyan-300">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-white">
                  {EDUCATION.institution}
                </h3>
                <p className="mt-1 font-mono text-xs text-cyan-300 sm:text-sm">
                  {EDUCATION.degree}
                </p>
                <p className="mt-2 text-sm text-slate-300">
                  Focus: {EDUCATION.focus}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-cyan-400/35 bg-cyan-400/10 px-5 py-3 text-left lg:text-right">
              <p className="font-mono text-[10px] uppercase tracking-wider text-cyan-200">
                Cumulative GPA
              </p>
              <p className="font-display text-3xl font-bold text-white">
                {EDUCATION.cgpa}
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 border-t border-slate-800 pt-8 md:grid-cols-2">
            {/* Semester GPAs */}
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                Semester Progression
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {EDUCATION.semesters.map((sem) => (
                  <div
                    key={sem.label}
                    className="rounded-xl border border-slate-800 bg-slate-950/60 p-4"
                  >
                    <p className="font-display text-2xl font-bold text-white">
                      {sem.value}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                      {sem.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Best Semester 2 Marks */}
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                Best Semester 2 Marks
              </p>
              <div className="mt-4 space-y-2.5">
                {EDUCATION.bestMarks.map((mark) => (
                  <div
                    key={mark.subject}
                    className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3"
                  >
                    <span className="text-sm text-slate-200">
                      {mark.subject}
                    </span>
                    <span className="font-mono text-sm font-bold text-lime-300">
                      {mark.score}/100
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
