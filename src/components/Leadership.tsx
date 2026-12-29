import { Crown, Code2 } from "lucide-react";
import { LEADERSHIP } from "@/content";

export function Leadership() {
  return (
    <section
      id="leadership"
      className="scroll-mt-20 border-b border-slate-800/80 bg-[#0d131d] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">
          03 // CAMPUS LEADERSHIP
        </p>
        <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.1rem)] font-bold tracking-tight text-white">
          Leading All Student Clubs
        </h2>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {LEADERSHIP.map((item, idx) => {
            const Icon = idx === 0 ? Crown : Code2;
            const isCurrent = idx === 0;
            return (
              <div
                key={item.role}
                className={`relative rounded-2xl border p-6 transition ${
                  isCurrent
                    ? "border-amber-400/40 bg-gradient-to-br from-[#14171f] via-[#0f151f] to-[#0b1017]"
                    : "border-slate-800 bg-[#0f151f]"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                      isCurrent
                        ? "border-amber-400/40 bg-amber-400/12 text-amber-300"
                        : "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold tracking-wider ${
                      isCurrent
                        ? "border border-amber-400/40 bg-amber-400/12 text-amber-300"
                        : "border border-slate-700 bg-slate-900 text-slate-300"
                    }`}
                  >
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-white sm:text-2xl">
                  {item.role}
                </h3>
                <p className="mt-1 font-mono text-xs text-slate-400">
                  {item.org}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-200 sm:text-base">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
