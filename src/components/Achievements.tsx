import { Trophy } from "lucide-react";
import { ACHIEVEMENTS } from "@/content";

export function Achievements() {
  return (
    <section
      id="achievements"
      className="scroll-mt-20 border-b border-slate-800/80 bg-[#0a0e14] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">
              04 // PODIUM &amp; LEADERBOARD
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.1rem)] font-bold tracking-tight text-white">
              Achievements
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 font-mono text-[11px] text-amber-300 w-fit">
            <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
            Verified Results Only
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ACHIEVEMENTS.map((item) => {
            const isAmber = item.accent === "amber";
            return (
              <article
                key={item.title}
                className={`relative flex flex-col rounded-2xl border p-6 transition hover:-translate-y-0.5 ${
                  isAmber
                    ? "border-amber-400/35 bg-gradient-to-b from-amber-500/8 via-[#0f151f] to-[#0f151f] hover:border-amber-300/60"
                    : "border-cyan-400/35 bg-gradient-to-b from-cyan-500/8 via-[#0f151f] to-[#0f151f] hover:border-cyan-300/60"
                }`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span
                    className={`font-display text-4xl font-bold tracking-tight ${
                      isAmber ? "text-amber-300" : "text-cyan-300"
                    }`}
                  >
                    {item.rank}
                  </span>
                  <span
                    className={`rounded-md px-2 py-1 font-mono text-[10px] font-semibold tracking-wider ${
                      isAmber
                        ? "border border-amber-400/30 bg-amber-400/10 text-amber-200"
                        : "border border-cyan-400/30 bg-cyan-400/10 text-cyan-200"
                    }`}
                  >
                    {item.rankLabel}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {item.detail}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
