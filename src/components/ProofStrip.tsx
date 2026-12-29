import { PROOF_STRIP } from "@/content";

export function ProofStrip() {
  const items = [...PROOF_STRIP, ...PROOF_STRIP];

  return (
    <section
      aria-label="Key quantified outcomes"
      className="marquee-wrapper relative overflow-hidden border-b border-slate-800/80 bg-[#0d131d] py-4"
    >
      <div className="animate-marquee items-center gap-6 px-4">
        {items.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            className="flex shrink-0 items-center gap-3 rounded-full border border-slate-800 bg-slate-950/60 px-4 py-2"
          >
            <span className="font-display text-sm font-bold text-cyan-300">
              {item.stat}
            </span>
            <span className="h-3 w-px bg-slate-700" aria-hidden="true" />
            <span className="font-mono text-xs text-slate-300">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
