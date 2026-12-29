const HERO_METRICS = [
  { stat: "8.15", label: "CGPA" },
  { stat: "94", label: "solo commits on SARVAM-X" },
  { stat: "4", label: "live projects" },
  { stat: "98%", label: "Oracle AI Foundations" },
  { stat: "VP", label: "All Student Clubs" },
];

export function ProofStrip() {
  return (
    <section
      aria-label="Key quantified outcomes"
      className="relative z-20 border-y border-[#221e19] bg-[#050505] py-5 sm:py-6"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-x-6 gap-y-5 px-5 sm:grid-cols-3 sm:px-8 lg:grid-cols-5 lg:px-12">
        {HERO_METRICS.map((item, idx) => (
          <div
            key={item.label}
            className={`flex flex-col gap-0.5 ${
              idx === HERO_METRICS.length - 1 ? "col-span-2 sm:col-span-1" : ""
            }`}
          >
            <span className="font-display text-2xl font-bold tracking-tight text-[#F5EAD6] sm:text-3xl">
              {item.stat}
              {idx === 3 && (
                <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#F97316] align-middle" />
              )}
            </span>
            <span className="font-mono text-[11px] leading-snug text-[#B8A98F] sm:text-xs">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
