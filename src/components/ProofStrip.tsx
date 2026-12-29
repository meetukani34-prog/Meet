import { PROOF_STRIP } from "@/content";

export function ProofStrip() {
  const items = [...PROOF_STRIP, ...PROOF_STRIP];

  return (
    <section
      aria-label="Key quantified outcomes"
      className="marquee-wrapper relative overflow-hidden border-b border-slate-800/80 bg-[#090e15] py-5"
    >
      <div className="animate-marquee items-center gap-10 px-6 sm:gap-14">
        {items.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            className="flex shrink-0 items-baseline gap-2.5"
          >
            <span className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
              {item.stat}
            </span>
            <span className="font-mono text-xs text-slate-400">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
