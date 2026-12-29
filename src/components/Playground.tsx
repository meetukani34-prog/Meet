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
      className="scroll-mt-20 border-b border-slate-800/80 bg-[#0a0e14] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-lime-300">
              02 // OPTIONAL PLAYGROUND
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.1rem)] font-bold tracking-tight text-white">
              The Model Lab
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
              Optional — everything here is also in plain text on this page.
              Poke around the local lookup terminal or the interactive 3-NN toy.
            </p>
          </div>

          {/* Escape hatch — always visible */}
          <a
            href="/read"
            className="inline-flex min-h-[44px] w-fit items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2 font-mono text-xs font-semibold text-slate-100 transition hover:border-cyan-400/60 hover:text-cyan-200"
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
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 font-mono text-xs font-semibold transition ${
              tab === "terminal"
                ? "bg-cyan-400 text-slate-950"
                : "border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-cyan-400/50 hover:text-white"
            }`}
          >
            <Terminal className="h-4 w-4" aria-hidden="true" />
            Ask-Me Terminal
          </button>

          <button
            type="button"
            onClick={() => setTab("minilab")}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 font-mono text-xs font-semibold transition ${
              tab === "minilab"
                ? "bg-lime-400 text-slate-950"
                : "border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-lime-400/50 hover:text-white"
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
