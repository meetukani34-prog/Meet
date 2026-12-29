"use client";

import { ABOUT } from "@/content";
import { ProfilePhoto } from "./ProfilePhoto";
import { useBuilder } from "./BuilderContext";
import { useSectionBuild } from "./useSectionBuild";
import { SectionOutline } from "./SectionOutline";

export function About() {
  const { moveCursorToElement, exitCursors, cursorsEnabled } = useBuilder();

  const { ref, building, progress } = useSectionBuild({
    durationMs: 950,
    onBuildStart: (el) => {
      if (!cursorsEnabled) return;
      const photo = el.querySelector("[data-about-photo]");
      const loop = el.querySelector("[data-about-loop]");
      moveCursorToElement("pandas", photo, { anchorX: 0.9, anchorY: 0.9, durationMs: 280 });
      window.setTimeout(() => {
        moveCursorToElement("python", loop, { anchorX: 0.7, anchorY: 0.5, durationMs: 320 });
      }, 340);
      window.setTimeout(() => exitCursors(), 900);
    },
  });

  const photoEase = 1 - Math.pow(1 - Math.min(1, progress / 0.5), 3);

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
        <h2 className="mt-1.5 font-condensed text-[clamp(2.1rem,4vw,3.1rem)] uppercase leading-[0.96] tracking-[0.01em] text-[#F5EAD6]">
          About Meet
        </h2>

        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          {/* Narrative copy with ONE larger portrait */}
          <div className="space-y-4 lg:col-span-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div
                data-about-photo
                className="relative h-44 w-44 shrink-0 rounded-2xl border border-[#F97316]/35 bg-[#120f0c] shadow-[0_0_40px_-14px_rgba(249,115,22,0.3)] will-change-transform sm:h-48 sm:w-48"
                style={
                  building
                    ? {
                        transform: `scale(${0.88 + photoEase * 0.12})`,
                        opacity: Math.max(0.2, photoEase),
                      }
                    : undefined
                }
              >
                <div className="h-full w-full overflow-hidden rounded-2xl">
                  <ProfilePhoto
                    alt="Meet Ukani"
                    className="h-full w-full brightness-[1.18] contrast-[1.06]"
                    fallbackTextClassName="text-4xl"
                  />
                </div>
                <SectionOutline active={building && progress < 0.72} label="about.photo" />
              </div>

              <div className="space-y-3.5">
                {ABOUT.paragraphs.map((p, idx) => {
                  const pp = Math.max(0, Math.min(1, (progress - 0.12 - idx * 0.14) / 0.35));
                  return (
                    <p
                      key={idx}
                      className="text-base leading-relaxed text-[#F5EAD6]/92"
                      style={building ? { opacity: Math.max(0.2, pp) } : undefined}
                    >
                      {p}
                    </p>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Quick-facts card (NO duplicate photo!) */}
          <aside className="lg:col-span-4">
            <div className="flex h-full flex-col rounded-2xl border border-[#26221c] bg-[#111111] p-5">
              <div className="border-b border-[#221e19] pb-3">
                <p className="font-display text-lg font-bold text-[#F5EAD6]">
                  Quick Facts
                </p>
                <p className="font-mono text-[11px] text-[#CFC0A6]">
                  snapshot :: verified
                </p>
              </div>

              <dl className="mt-4 space-y-3">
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
          </aside>
        </div>

        {/* Full-width How I Build Loop row */}
        <div data-about-loop className="mt-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F97316]">
            How I Build Loop
          </p>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT.buildLoop.map((step, idx) => {
              const p = Math.max(0, Math.min(1, (progress - 0.3 - idx * 0.08) / 0.35));
              const ease = 1 - Math.pow(1 - p, 3);
              return (
                <div
                  key={step.step}
                  className="flex h-full flex-col rounded-2xl border border-[#26221c] bg-[#111111] p-4 transition hover:border-[#F97316]/55"
                  style={
                    building
                      ? {
                          opacity: Math.max(0.2, ease),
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
