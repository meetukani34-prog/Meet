"use client";

import { Terminal, Cpu, Radio, Award, Layers } from "lucide-react";
import { NEXUS_SPOTLIGHT } from "@/content";
import { useBuilder } from "./BuilderContext";
import { useSectionBuild } from "./useSectionBuild";
import { SectionOutline } from "./SectionOutline";

const ICONS = [Layers, Cpu, Radio, Award];

export function NexusSpotlight() {
  const { moveCursorToElement, sendToIdleMargins, cursorsEnabled } = useBuilder();

  const { ref, building, progress } = useSectionBuild({
    durationMs: 1050,
    onBuildStart: (el) => {
      if (!cursorsEnabled) return;
      const panel = el.querySelector("[data-nexus-panel]");
      const heading = el.querySelector("h2");
      const stats = el.querySelector("[data-nexus-stats]");
      moveCursorToElement("python", panel, { anchorX: 0.02, anchorY: 0.05, durationMs: 260 });
      moveCursorToElement("gemini", heading, { anchorX: 0.3, anchorY: 0.5, durationMs: 300 });
      window.setTimeout(() => {
        moveCursorToElement("python", panel, { anchorX: 0.98, anchorY: 0.95, durationMs: 340 });
        moveCursorToElement("supabase", stats, { anchorX: 0.85, anchorY: 0.5, durationMs: 340 });
      }, 360);
      window.setTimeout(() => sendToIdleMargins(), 980);
    },
  });

  const typedHeading = building
    ? NEXUS_SPOTLIGHT.heading.slice(0, Math.floor(Math.min(1, progress / 0.7) * NEXUS_SPOTLIGHT.heading.length))
    : NEXUS_SPOTLIGHT.heading;

  const panelEase = 1 - Math.pow(1 - Math.min(1, progress / 0.5), 3);

  return (
    <section
      id="nexus"
      ref={ref}
      className="relative scroll-mt-20 overflow-hidden border-b border-[#221e19] bg-[#050505] py-10 sm:py-14"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          data-nexus-panel
          className="relative overflow-hidden rounded-3xl border border-[#2f2922] bg-[#111111] p-6 sm:p-8 lg:p-10 will-change-transform"
          style={
            building
              ? {
                  transform: `translate3d(0, ${(1 - panelEase) * 18}px, 0) scale(${0.985 + panelEase * 0.015})`,
                  opacity: Math.max(0.2, panelEase),
                }
              : undefined
          }
        >
          <SectionOutline active={building && progress < 0.82} label="NEXUS.frame" />

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F97316]/45 bg-[#F97316]/12 px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-[#F97316]">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              {NEXUS_SPOTLIGHT.runId}
            </span>
            <span className="rounded-full border border-[#3a332a] bg-[#0a0a0a] px-3 py-1 font-mono text-[11px] font-semibold text-[#F5EAD6]">
              RECOGNIZED BY SUNSTONE &amp; RATHINAM
            </span>
          </div>

          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="font-condensed text-[clamp(2rem,4.2vw,3.3rem)] uppercase leading-[0.98] tracking-[0.01em] text-[#F5EAD6]">
                <span className="sr-only">{NEXUS_SPOTLIGHT.heading}</span>
                <span aria-hidden="true">
                  {typedHeading}
                  {building && progress < 0.72 && (
                    <span className="ml-0.5 inline-block h-[0.9em] w-[3px] animate-pulse bg-[#F97316] align-middle" />
                  )}
                </span>
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#F5EAD6]/90 sm:text-lg">
                {NEXUS_SPOTLIGHT.copy}
              </p>

              <p className="mt-3 font-mono text-xs text-[#F97316]">
                {NEXUS_SPOTLIGHT.note}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {NEXUS_SPOTLIGHT.chips.map((chip, idx) => {
                  const chipP = Math.max(0, Math.min(1, (progress - 0.35 - idx * 0.06) / 0.25));
                  return (
                    <span
                      key={chip}
                      className="rounded-lg border border-[#2e2922] bg-[#0a0a0a] px-3 py-1.5 font-mono text-xs text-[#F5EAD6]"
                      style={
                        building
                          ? { opacity: chipP, transform: `scale(${0.9 + chipP * 0.1})` }
                          : undefined
                      }
                    >
                      {chip}
                    </span>
                  );
                })}
              </div>
            </div>

            <div data-nexus-stats className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
              {NEXUS_SPOTLIGHT.highlights.map((item, idx) => {
                const Icon = ICONS[idx % ICONS.length];
                const cardP = Math.max(0, Math.min(1, (progress - 0.25 - idx * 0.09) / 0.32));
                const cardEase = 1 - Math.pow(1 - cardP, 3);
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-[#26221c] bg-[#0a0a0a] p-4 transition hover:border-[#F97316]/50"
                    style={
                      building
                        ? {
                            opacity: Math.max(0.15, cardEase),
                            transform: `translate3d(0, ${(1 - cardEase) * 16}px, 0)`,
                          }
                        : undefined
                    }
                  >
                    <Icon className="h-5 w-5 text-[#F97316]" aria-hidden="true" />
                    <p className="mt-3 font-display text-lg font-bold text-[#F5EAD6] sm:text-xl">
                      {item.value}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-[#F5EAD6]/80">
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs text-[#CFC0A6]">{item.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
