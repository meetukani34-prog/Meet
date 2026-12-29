import { Crown, Code2 } from "lucide-react";
import { LEADERSHIP } from "@/content";

export function Leadership() {
  return (
    <section
      id="leadership"
      className="scroll-mt-20 border-b border-[#221e19] bg-[#050505] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
          03 // CAMPUS LEADERSHIP
        </p>
        <h2 className="mt-2 font-condensed text-[clamp(2.4rem,5vw,3.8rem)] uppercase leading-[0.95] tracking-[0.01em] text-[#F5EAD6]">
          Leading All Student Clubs
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {LEADERSHIP.map((item, idx) => {
            const Icon = idx === 0 ? Crown : Code2;
            const isCurrent = idx === 0;
            return (
              <div
                key={item.role}
                className={`relative rounded-2xl border p-6 transition ${
                  isCurrent
                    ? "border-[#F97316]/45 bg-[#111111]"
                    : "border-[#26221c] bg-[#111111]"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                      isCurrent
                        ? "border-[#F97316]/45 bg-[#F97316]/12 text-[#F97316]"
                        : "border-[#2e2922] bg-[#0a0a0a] text-[#F5EAD6]"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold tracking-wider ${
                      isCurrent
                        ? "border border-[#F97316]/45 bg-[#F97316]/12 text-[#F97316]"
                        : "border border-[#2e2922] bg-[#0a0a0a] text-[#B8A98F]"
                    }`}
                  >
                    {item.period}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-[#F5EAD6] sm:text-2xl">
                  {item.role}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#B8A98F]">
                  {item.org}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#F5EAD6]/90 sm:text-base">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
