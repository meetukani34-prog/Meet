import { ABOUT } from "@/content";
import { ProfilePhoto } from "./ProfilePhoto";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-[#221e19] bg-[#050505] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
          07 // STORY &amp; METHOD
        </p>
        <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.1rem)] font-bold tracking-tight text-[#F5EAD6]">
          About Meet
        </h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Narrative copy */}
          <div className="space-y-5 lg:col-span-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-[#2f2922] bg-[#111111]">
                <ProfilePhoto
                  alt="Meet Ukani"
                  className="h-full w-full"
                  fallbackTextClassName="text-xl"
                />
              </div>
              <p className="text-base leading-relaxed text-[#F5EAD6]/90 sm:text-lg">
                {ABOUT.paragraphs[0]}
              </p>
            </div>

            {ABOUT.paragraphs.slice(1).map((p, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[#F5EAD6]/90 sm:text-lg"
              >
                {p}
              </p>
            ))}

            {/* How I build loop */}
            <div className="pt-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#F97316]">
                How I Build Loop
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {ABOUT.buildLoop.map((step) => (
                  <div
                    key={step.step}
                    className="rounded-xl border border-[#26221c] bg-[#111111] p-3.5 transition hover:border-[#F97316]/55"
                  >
                    <span className="font-mono text-[11px] font-bold text-[#F97316]">
                      {step.step}
                    </span>
                    <h3 className="mt-1 font-display text-base font-bold text-[#F5EAD6]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#B8A98F]">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick-facts card */}
          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-[#26221c] bg-[#111111] p-6">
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
                  <p className="font-mono text-xs text-[#B8A98F]">
                    snapshot :: verified
                  </p>
                </div>
              </div>

              <dl className="mt-5 space-y-4">
                {ABOUT.quickFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-[#B8A98F]">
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
      </div>
    </section>
  );
}
