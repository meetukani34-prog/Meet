"use client";

import { Trophy } from "lucide-react";
import { ACHIEVEMENTS } from "@/content";
import { useBuilder } from "./BuilderContext";
import { useSectionBuild } from "./useSectionBuild";
import { SectionOutline } from "./SectionOutline";

export function Achievements() {
  const { moveCursorToElement, sendToIdleMargins, cursorsEnabled } = useBuilder();

  const { ref, building, progress } = useSectionBuild({
    durationMs: 950,
    onBuildStart: (el) => {
      if (!cursorsEnabled) return;
      const cards = el.querySelectorAll("article");
      if (cards[0]) moveCursorToElement("pandas", cards[0], { anchorX: 0.5, anchorY: 0.25, durationMs: 280 });
      if (cards[1]) moveCursorToElement("supabase", cards[1], { anchorX: 0.5, anchorY: 0.25, durationMs: 320 });
      if (cards[2]) moveCursorToElement("gemini", cards[2], { anchorX: 0.5, anchorY: 0.25, durationMs: 340 });
      window.setTimeout(() => sendToIdleMargins(), 920);
    },
  });

  return (
    <section
      id="achievements"
      ref={ref}
      className="scroll-mt-20 border-b border-[#221e19] bg-[#050505] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
              04 // PODIUM &amp; LEADERBOARD
            </p>
            <h2 className="mt-2 font-condensed text-[clamp(2.4rem,5vw,3.8rem)] uppercase leading-[0.95] tracking-[0.01em] text-[#F5EAD6]">
              Achievements
            </h2>
          </div>
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#F97316]/35 bg-[#111111] px-3.5 py-1.5 font-mono text-[11px] text-[#F97316]">
            <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
            Verified Results Only
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => {
            const isOrange = item.accent === "orange";
            const p = Math.max(0, Math.min(1, (progress - idx * 0.12) / 0.55));
            const ease = 1 - Math.pow(1 - p, 3);

            return (
              <article
                key={item.title}
                className={`relative flex flex-col rounded-2xl border p-6 transition will-change-transform hover:-translate-y-0.5 ${
                  isOrange
                    ? "border-[#F97316]/45 bg-[#111111] hover:border-[#F97316]"
                    : "border-[#2f2922] bg-[#111111] hover:border-[#F97316]/60"
                }`}
                style={
                  building
                    ? {
                        transform: `translate3d(0, ${(1 - ease) * 32}px, 0)`,
                        opacity: Math.max(0.15, ease),
                      }
                    : undefined
                }
              >
                <SectionOutline active={building && p > 0.15 && p < 0.9} />

                <div className="flex items-baseline justify-between gap-3">
                  <span
                    className={`font-display text-4xl font-bold tracking-tight ${
                      isOrange ? "text-[#F97316]" : "text-[#F5EAD6]"
                    }`}
                  >
                    {item.rank}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider ${
                      isOrange
                        ? "border border-[#F97316]/40 bg-[#F97316]/12 text-[#F97316]"
                        : "border border-[#2e2922] bg-[#0a0a0a] text-[#CFC0A6]"
                    }`}
                  >
                    {item.rankLabel}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-[#F5EAD6]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#CFC0A6]">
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
