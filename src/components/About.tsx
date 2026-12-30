"use client";

import { ABOUT } from "@/content";
import { useBuilder } from "./BuilderContext";
import { useSectionBuild } from "./useSectionBuild";
import { SectionOutline } from "./SectionOutline";

export function About() {
  const { moveCursorToElement, scheduleCursorStep, exitCursors, cursorsEnabled } = useBuilder();

  const { ref, building, progress } = useSectionBuild({
    durationMs: 920,
    onBuildStart: (el, gen) => {
      if (!cursorsEnabled) return;
      const heading = el.querySelector("h2");
      const facts = el.querySelector("[data-about-facts]");
      const loop = el.querySelector("[data-about-loop]");
      moveCursorToElement("python", heading, { anchorX: 0.78, anchorY: 0.0, offsetY: -18, durationMs: 240 });
      moveCursorToElement("pandas", facts, { anchorX: 0.7, anchorY: 0.0, offsetY: -18, durationMs: 260 });
      scheduleCursorStep(() => {
        moveCursorToElement("react", loop, { anchorX: 0.45, anchorY: 0.0, offsetY: -18, durationMs: 250 });
      }, 300, gen);
      scheduleCursorStep(() => exitCursors(), 860, gen);
    },
  });

  const typedHeading = building
    ? "About Meet".slice(0, Math.floor(Math.min(1, progress / 0.42) * "About Meet".length))
    : "About Meet";
  const factsEase = 1 - Math.pow(1 - Math.max(0, Math.min(1, (progress - 0.1) / 0.5)), 3);

  return (
    <section
      id="about"
      ref={ref}
      className="scroll-mt-20 border-b border-[#221e19] bg-[#050505] py-7 sm:py-9"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
          07 // STORY &amp; METHOD
        </p>
        <h2 className="relative mt-1.5 inline-block font-condensed text-[clamp(2.1rem,4vw,3.1rem)] uppercase leading-[0.96] tracking-[0.01em] text-[#F5EAD6]">
          <span className="sr-only">About Meet</span>
          <span aria-hidden="true">
            {typedHeading}
            {building && progress < 0.45 && (
              <span className="ml-0.5 inline-block h-[0.86em] w-[3px] animate-pulse bg-[#F97316] align-middle" />
            )}
          </span>
          <SectionOutline active={building && progress < 0.55} label="about" />
        </h2>

        {/* Clean editorial 2-col layout — NO duplicate hero photo! Quick Facts carries the right column */}
        <div className="mt-5 grid items-start gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            {ABOUT.paragraphs.map((p, idx) => {
              const pp = Math.max(0, Math.min(1, (progress - 0.08 - idx * 0.1) / 0.35));
              const ease = 1 - Math.pow(1 - pp, 3);
              return (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[#F5EAD6]/92 sm:text-[17px]"
                  style={
                    building
                      ? {
                          opacity: Math.max(0.5, ease),
                          transform: `translate3d(0, ${(1 - ease) * 10}px, 0)`,
                        }
                      : undefined
                  }
                >
                  {p}
                </p>
              );
            })}
          </div>

          <aside
            data-about-facts
            className="relative lg:col-span-5"
            style={
              building
                ? {
                    opacity: Math.max(0.52, factsEase),
                    transform: `translate3d(${(1 - factsEase) * 24}px, 0, 0)`,
                  }
                : undefined
            }
          >
            <div className="rounded-2xl border border-[#2a251e] bg-[#111111] p-5 sm:p-6">
              <div className="border-b border-[#221e19] pb-3">
                <p className="font-display text-lg font-bold text-[#F5EAD6]">
                  Quick Facts
                </p>
                <p className="font-mono text-[11px] text-[#CFC0A6]">
                  snapshot :: verified
                </p>
              </div>

              <dl className="mt-4 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
                {ABOUT.quickFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[#F97316]">
                      {fact.label}
                    </dt>
                    <dd className="mt-0.5 text-sm font-medium text-[#F5EAD6]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <SectionOutline active={building && progress > 0.1 && progress < 0.78} label="facts" />
          </aside>
        </div>

        {/* Full-width How I Build Loop row */}
        <div data-about-loop className="relative mt-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F97316]">
            How I Build Loop
          </p>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT.buildLoop.map((step, idx) => {
              const p = Math.max(0, Math.min(1, (progress - 0.25 - idx * 0.08) / 0.35));
              const ease = 1 - Math.pow(1 - p, 3);
              return (
                <div
                  key={step.step}
                  className="flex flex-col rounded-2xl border border-[#26221c] bg-[#111111] p-4 transition hover:border-[#F97316]/55"
                  style={
                    building
                      ? {
                          opacity: Math.max(0.5, ease),
                          transform: `translate3d(0, ${(1 - ease) * 14}px, 0)`,
                        }
                      : undefined
                  }
                >
                  <span className="font-mono text-xs font-bold text-[#F97316]">{step.step}</span>
                  <h3 className="mt-1 font-display text-base font-bold text-[#F5EAD6]">{step.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#CFC0A6]">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
