"use client";

import { useState } from "react";
import { Terminal, ScatterChart, ArrowDown } from "lucide-react";
import { AskMeTerminal } from "./AskMeTerminal";
import { MiniLab } from "./MiniLab";
import { useBuilder } from "./BuilderContext";
import { useSectionBuild } from "./useSectionBuild";
import { SectionOutline } from "./SectionOutline";

export function Playground() {
  const [tab, setTab] = useState<"terminal" | "minilab">("terminal");
  const { moveCursorToElement, scheduleCursorStep, exitCursors, cursorsEnabled } = useBuilder();

  const { ref, building, progress } = useSectionBuild({
    durationMs: 920,
    onBuildStart: (el, gen) => {
      if (!cursorsEnabled) return;
      const heading = el.querySelector("h2");
      const term = el.querySelector("[data-lab-panel]");
      moveCursorToElement("react", heading, { anchorX: 0.85, anchorY: 0.0, offsetY: -18, durationMs: 220 });
      moveCursorToElement("gemini", term, { anchorX: 0.25, anchorY: 0.0, offsetY: -16, durationMs: 250 });
      scheduleCursorStep(() => {
        moveCursorToElement("supabase", term, { anchorX: 0.82, anchorY: 0.0, offsetY: -16, durationMs: 260 });
      }, 280, gen);
      scheduleCursorStep(() => exitCursors(), 860, gen);
    },
  });

  const panelEase = 1 - Math.pow(1 - Math.min(1, progress / 0.6), 3);

  return (
    <section
      id="lab"
      ref={ref}
      className="scroll-mt-20 border-b border-[#221e19] bg-[#050505] py-7 sm:py-9"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
              02 // OPTIONAL PLAYGROUND
            </p>
            <h2 className="relative mt-1.5 inline-block font-condensed text-[clamp(2.1rem,4vw,3.1rem)] uppercase leading-[0.96] tracking-[0.01em] text-[#F5EAD6]">
              The Model Lab
              <SectionOutline active={building && progress < 0.45} label="lab.shell" />
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#CFC0A6] sm:text-base">
              Optional — everything here is also in plain text on this page.
              Poke around the local lookup terminal or the interactive 3-NN toy.
            </p>
          </div>

          <a
            href="/read"
            className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-full border border-[#F5EAD6]/40 bg-transparent px-5 py-2 font-mono text-xs font-semibold text-[#F5EAD6] transition hover:border-[#F97316] hover:text-[#F97316]"
          >
            <span>Read it as a page</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab("terminal")}
            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-2 font-mono text-xs font-semibold transition ${
              tab === "terminal"
                ? "bg-[#F97316] text-[#050505]"
                : "border border-[#2a251e] bg-[#111111] text-[#B8A98F] hover:border-[#F97316]/60 hover:text-[#F5EAD6]"
            }`}
          >
            <Terminal className="h-4 w-4" aria-hidden="true" />
            Ask-Me Terminal
          </button>

          <button
            type="button"
            onClick={() => setTab("minilab")}
            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-5 py-2 font-mono text-xs font-semibold transition ${
              tab === "minilab"
                ? "bg-[#F97316] text-[#050505]"
                : "border border-[#2a251e] bg-[#111111] text-[#B8A98F] hover:border-[#F97316]/60 hover:text-[#F5EAD6]"
            }`}
          >
            <ScatterChart className="h-4 w-4" aria-hidden="true" />
            Mini Lab (3-NN Toy)
          </button>
        </div>

        <div
          data-lab-panel
          className="relative mt-5 will-change-transform"
          style={
            building
              ? {
                  transform: `translate3d(0, ${(1 - panelEase) * 20}px, 0)`,
                  opacity: Math.max(0.6, panelEase),
                }
              : undefined
          }
        >
          {tab === "terminal" ? <AskMeTerminal /> : <MiniLab />}
          <SectionOutline active={building && progress > 0.1 && progress < 0.8} label="terminal" />
        </div>
      </div>
    </section>
  );
}
