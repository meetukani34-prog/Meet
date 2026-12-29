import { ShieldCheck, Award } from "lucide-react";
import { CERTIFICATIONS } from "@/content";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="scroll-mt-20 border-b border-[#221e19] bg-[#050505] py-10 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
          05 // CREDENTIALS
        </p>
        <h2 className="mt-2 font-condensed text-[clamp(2.4rem,5vw,3.8rem)] uppercase leading-[0.95] tracking-[0.01em] text-[#F5EAD6]">
          Certifications
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-[#CFC0A6]">
          Public listing displays certification title, issuer, score and year —
          credential IDs are intentionally omitted for privacy.
        </p>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[#26221c] bg-[#111111]">
          <div className="divide-y divide-[#221e19]">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.name}
                className={`flex flex-col gap-3 p-5 transition sm:flex-row sm:items-center sm:justify-between ${
                  cert.highlight
                    ? "bg-[#171411]"
                    : "hover:bg-[#151515]"
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                      cert.highlight
                        ? "border-[#F97316]/50 bg-[#F97316]/14 text-[#F97316]"
                        : "border-[#2e2922] bg-[#0a0a0a] text-[#B8A98F]"
                    }`}
                  >
                    {cert.highlight ? (
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Award className="h-4 w-4" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-[#F5EAD6] sm:text-lg">
                      {cert.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-[#B8A98F]">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                <span
                  className={`w-fit rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold sm:shrink-0 ${
                    cert.highlight
                      ? "border border-[#F97316]/45 bg-[#F97316]/14 text-[#F97316]"
                      : "border border-[#2e2922] bg-[#0a0a0a] text-[#F5EAD6]/85"
                  }`}
                >
                  {cert.detail}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
