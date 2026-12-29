"use client";

import { useState } from "react";
import { Terminal, ScatterChart, ArrowDown } from "lucide-react";
import { AskMeTerminal } from "./AskMeTerminal";
import { MiniLab } from "./MiniLab";

export function Playground() {
  const [tab, setTab] = useState<"terminal" | "minilab">("terminal");

  return (
    <section
      id="lab"
      className="scroll-mt-20 border-b border-[#221e19] bg-[#050505] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
              02 // OPTIONAL PLAYGROUND
            </p>
            <h2 className="mt-2 font-condensed text-[clamp(2.4rem,5vw,3.8rem)] uppercase leading-[0.95] tracking-[0.01em] text-[#F5EAD6]">
              The Model Lab
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#CFC0A6] sm:text-base">
              Optional — everything here is also in plain text on this page.
              Poke around the local lookup terminal or the interactive 3-NN toy.
            </p>
          </div>

          {/* Escape hatch — always visible */}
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
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 font-mono text-xs font-semibold transition ${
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
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 font-mono text-xs font-semibold transition ${
              tab === "minilab"
                ? "bg-[#F97316] text-[#050505]"
                : "border border-[#2a251e] bg-[#111111] text-[#B8A98F] hover:border-[#F97316]/60 hover:text-[#F5EAD6]"
            }`}
          >
            <ScatterChart className="h-4 w-4" aria-hidden="true" />
            Mini Lab (3-NN Toy)
          </button>
        </div>

        <div className="mt-5">
          {tab === "terminal" ? <AskMeTerminal /> : <MiniLab />}
        </div>
      </div>
    </section>
  );
}
