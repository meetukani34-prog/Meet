import { Terminal, Cpu, Radio, Award, Layers } from "lucide-react";
import { NEXUS_SPOTLIGHT } from "@/content";

const ICONS = [Layers, Cpu, Radio, Award];

export function NexusSpotlight() {
  return (
    <section
      id="nexus"
      className="relative overflow-hidden border-b border-slate-800/80 bg-[#0d131d] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/2 h-[380px] w-[380px] -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-cyan-400/35 bg-gradient-to-br from-[#0f1a26] via-[#0d141f] to-[#0a0f16] p-6 sm:p-10 lg:p-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-400/15 px-3 py-1 font-mono text-[11px] font-bold tracking-wider text-cyan-200">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              {NEXUS_SPOTLIGHT.runId}
            </span>
            <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 font-mono text-[11px] font-semibold text-amber-300">
              RECOGNIZED BY SUNSTONE &amp; RATHINAM
            </span>
          </div>

          <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[clamp(1.85rem,4vw,3rem)] font-bold leading-[1.08] tracking-tight text-white">
                {NEXUS_SPOTLIGHT.heading}
              </h2>

              <p className="mt-5 text-base leading-relaxed text-slate-200 sm:text-lg">
                {NEXUS_SPOTLIGHT.copy}
              </p>

              <p className="mt-3 font-mono text-xs text-cyan-300/90">
                {NEXUS_SPOTLIGHT.note}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {NEXUS_SPOTLIGHT.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-lg border border-slate-700 bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-slate-100"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
              {NEXUS_SPOTLIGHT.highlights.map((item, idx) => {
                const Icon = ICONS[idx % ICONS.length];
                return (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-slate-800 bg-slate-950/75 p-4 transition hover:border-cyan-400/45"
                  >
                    <Icon
                      className="h-5 w-5 text-cyan-300"
                      aria-hidden="true"
                    />
                    <p className="mt-3 font-display text-lg font-bold text-white sm:text-xl">
                      {item.value}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-slate-300">
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{item.detail}</p>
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
