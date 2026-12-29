"use client";

import { ABOUT } from "@/content";
import { ProfilePhoto } from "./ProfilePhoto";
import { useBuilder } from "./BuilderContext";
import { useSectionBuild } from "./useSectionBuild";
import { SectionOutline } from "./SectionOutline";

export function About() {
  const { moveCursorToElement, sendToIdleMargins, cursorsEnabled } = useBuilder();

  const { ref, building, progress } = useSectionBuild({
    durationMs: 1000,
    onBuildStart: (el) => {
      if (!cursorsEnabled) return;
      const photo = el.querySelector("[data-about-photo]");
      const heading = el.querySelector("h2");
      const loop = el.querySelector("[data-about-loop]");
      moveCursorToElement("pandas", photo, { anchorX: 0.9, anchorY: 0.9, durationMs: 300 });
      moveCursorToElement("gemini", heading, { anchorX: 0.65, anchorY: 0.5, durationMs: 280 });
      window.setTimeout(() => {
        moveCursorToElement("python", loop, { anchorX: 0.72, anchorY: 0.5, durationMs: 340 });
      }, 380);
      window.setTimeout(() => sendToIdleMargins(), 950);
    },
  });

  const photoEase = 1 - Math.pow(1 - Math.min(1, progress / 0.5), 3);

  return (
    <section
      id="about"
      ref={ref}
      className="scroll-mt-20 border-b border-[#221e19] bg-[#050505] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
          07 // STORY &amp; METHOD
        </p>
        <h2 className="mt-2 font-condensed text-[clamp(2.4rem,5vw,3.8rem)] uppercase leading-[0.95] tracking-[0.01em] text-[#F5EAD6]">
          About Meet
        </h2>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Narrative copy */}
          <div className="space-y-4 lg:col-span-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div
                data-about-photo
                className="relative h-24 w-24 shrink-0 rounded-xl border border-[#2f2922] bg-[#111111] will-change-transform"
                style={
                  building
                    ? {
                        transform: `scale(${0.86 + photoEase * 0.14})`,
                        opacity: Math.max(0.2, photoEase),
                      }
                    : undefined
                }
              >
                <div className="h-full w-full overflow-hidden rounded-xl">
                  <ProfilePhoto
                    alt="Meet Ukani"
                    className="h-full w-full"
                    fallbackTextClassName="text-xl"
                  />
                </div>
                <SectionOutline active={building && progress < 0.72} />
              </div>

              <p
                className="text-base leading-relaxed text-[#F5EAD6]/92 sm:text-lg"
                style={building ? { opacity: Math.max(0.2, Math.min(1, progress / 0.45)) } : undefined}
              >
                {ABOUT.paragraphs[0]}
              </p>
            </div>

            {ABOUT.paragraphs.slice(1).map((p, idx) => {
              const pp = Math.max(0, Math.min(1, (progress - 0.18 - idx * 0.16) / 0.35));
              return (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-[#F5EAD6]/92 sm:text-lg"
                  style={building ? { opacity: Math.max(0.18, pp) } : undefined}
                >
                  {p}
                </p>
              );
            })}
          </div>

          {/* Quick-facts card */}
          <aside className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-2xl border border-[#26221c] bg-[#111111] p-6">
              <div className="flex items-center gap-4 border-b border-[#221e19] pb-5">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[#2f2922] bg-[#0a0a0a]">
                  <ProfilePhoto
                    alt="Meet Ukani"
                    className="h-full w-full"
                    fallbackTextClassName="text-lg"
                  />
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-[#F5EAD6]">
                    Quick Facts
                  </p>
                  <p className="font-mono text-xs text-[#CFC0A6]">
                    snapshot :: verified
                  </p>
                </div>
              </div>

              <dl className="mt-5 space-y-3.5">
                {ABOUT.quickFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[#CFC0A6]">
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
        <div data-about-loop className="mt-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F97316]">
            How I Build Loop
          </p>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT.buildLoop.map((step, idx) => {
              const p = Math.max(0, Math.min(1, (progress - 0.35 - idx * 0.08) / 0.35));
              const ease = 1 - Math.pow(1 - p, 3);
              return (
                <div
                  key={step.step}
                  className="flex h-full flex-col rounded-2xl border border-[#26221c] bg-[#111111] p-5 transition hover:border-[#F97316]/55"
                  style={
                    building
                      ? {
                          opacity: Math.max(0.18, ease),
                          transform: `translate3d(0, ${(1 - ease) * 16}px, 0)`,
                        }
                      : undefined
                  }
                >
                  <span className="font-mono text-xs font-bold text-[#F97316]">
                    {step.step}
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#F5EAD6]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#CFC0A6]">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
