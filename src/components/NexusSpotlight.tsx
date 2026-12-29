import { Terminal, Cpu, Radio, Award, Layers } from "lucide-react";
import { NEXUS_SPOTLIGHT } from "@/content";

const ICONS = [Layers, Cpu, Radio, Award];

export function NexusSpotlight() {
  return (
    <section
      id="nexus"
      className="relative scroll-mt-20 overflow-hidden border-b border-[#221e19] bg-[#050505] py-10 sm:py-14"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#2f2922] bg-[#111111] p-6 sm:p-8 lg:p-10">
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
                {NEXUS_SPOTLIGHT.heading}
              </h2>

              <p className="mt-5 text-base leading-relaxed text-[#F5EAD6]/90 sm:text-lg">
                {NEXUS_SPOTLIGHT.copy}
              </p>

              <p className="mt-3 font-mono text-xs text-[#F97316]">
                {NEXUS_SPOTLIGHT.note}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {NEXUS_SPOTLIGHT.chips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-lg border border-[#2e2922] bg-[#0a0a0a] px-3 py-1.5 font-mono text-xs text-[#F5EAD6]"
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
                    className="rounded-2xl border border-[#26221c] bg-[#0a0a0a] p-4 transition hover:border-[#F97316]/50"
                  >
                    <Icon
                      className="h-5 w-5 text-[#F97316]"
                      aria-hidden="true"
                    />
                    <p className="mt-3 font-display text-lg font-bold text-[#F5EAD6] sm:text-xl">
                      {item.value}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-[#F5EAD6]/80">
                      {item.label}
                    </p>
                    <p className="mt-1 text-xs text-[#B8A98F]">{item.detail}</p>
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
