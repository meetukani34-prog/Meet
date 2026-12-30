"use client";

import { Crown, Code2 } from "lucide-react";
import { LEADERSHIP } from "@/content";
import { useBuilder } from "./BuilderContext";
import { useSectionBuild } from "./useSectionBuild";
import { SectionOutline } from "./SectionOutline";

export function Leadership() {
  const { moveCursorToElement, scheduleCursorStep, exitCursors, cursorsEnabled } = useBuilder();

  const { ref, building, progress } = useSectionBuild({
    durationMs: 900,
    onBuildStart: (el, gen) => {
      if (!cursorsEnabled) return;
      const cards = el.querySelectorAll("[data-lead-card]");
      if (cards[0]) moveCursorToElement("python", cards[0], { anchorX: 0.88, anchorY: 0.0, offsetY: -16, durationMs: 240 });
      if (cards[1]) moveCursorToElement("react", cards[1], { anchorX: 0.12, anchorY: 0.0, offsetY: -16, durationMs: 250 });
      scheduleCursorStep(() => {
        if (cards[1]) moveCursorToElement("react", cards[1], { anchorX: 0.5, anchorY: 0.0, offsetY: -16, durationMs: 220, click: true });
      }, 320, gen);
      scheduleCursorStep(() => exitCursors(), 840, gen);
    },
  });

  return (
    <section
      id="leadership"
      ref={ref}
      className="scroll-mt-20 border-b border-[#221e19] bg-[#050505] py-7 sm:py-9"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
          03 // CAMPUS LEADERSHIP
        </p>
        <h2 className="mt-1.5 font-condensed text-[clamp(2.1rem,4vw,3.1rem)] uppercase leading-[0.96] tracking-[0.01em] text-[#F5EAD6]">
          Leading All Student Clubs
        </h2>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {LEADERSHIP.map((item, idx) => {
            const Icon = idx === 0 ? Crown : Code2;
            const isCurrent = idx === 0;
            const p = Math.max(0, Math.min(1, (progress - idx * 0.14) / 0.65));
            const ease = 1 - Math.pow(1 - p, 3);
            const rot = building ? (1 - ease) * (idx === 0 ? -1.8 : 1.6) : 0;

            return (
              <div
                key={item.role}
                data-lead-card
                className={`relative rounded-2xl border p-6 transition will-change-transform ${
                  isCurrent
                    ? "border-[#F97316]/45 bg-[#111111]"
                    : "border-[#26221c] bg-[#111111]"
                }`}
                style={
                  building
                    ? {
                        transform: `translate3d(${(1 - ease) * (idx === 0 ? -24 : 24)}px, 0, 0) rotate(${rot}deg)`,
                        opacity: Math.max(0.55, ease),
                      }
                    : undefined
                }
              >
                <SectionOutline active={building && p > 0.1 && p < 0.92} label="align" />

                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                      isCurrent
                        ? "border-[#F97316]/45 bg-[#F97316]/12 text-[#F97316]"
                        : "border-[#2e2922] bg-[#0a0a0a] text-[#F5EAD6]"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold tracking-wider ${
                      isCurrent
                        ? "border border-[#F97316]/45 bg-[#F97316]/12 text-[#F97316]"
                        : "border border-[#2e2922] bg-[#0a0a0a] text-[#CFC0A6]"
                    }`}
                  >
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-[#F5EAD6] sm:text-2xl">
                  {item.role}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#CFC0A6]">
                  {item.org}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#F5EAD6]/90 sm:text-base">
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
