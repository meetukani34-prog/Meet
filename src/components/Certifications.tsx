import { ShieldCheck, Award } from "lucide-react";
import { CERTIFICATIONS } from "@/content";

export function Certifications() {
  return (
    <section
      id="certifications"
      className="border-b border-slate-800/80 bg-[#0d131d] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cyan-300">
          05 // CREDENTIALS
        </p>
        <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.1rem)] font-bold tracking-tight text-white">
          Certifications
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Public listing displays certification title, issuer, score and year —
          credential IDs are intentionally omitted for privacy.
        </p>

        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-800 bg-[#0f151f]">
          <div className="divide-y divide-slate-800/80">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.name}
                className={`flex flex-col gap-3 p-5 transition sm:flex-row sm:items-center sm:justify-between ${
                  cert.highlight
                    ? "bg-gradient-to-r from-cyan-500/10 via-transparent to-transparent"
                    : "hover:bg-slate-900/50"
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                      cert.highlight
                        ? "border-cyan-400/50 bg-cyan-400/15 text-cyan-300"
                        : "border-slate-700 bg-slate-900 text-slate-300"
                    }`}
                  >
                    {cert.highlight ? (
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Award className="h-4 w-4" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-white sm:text-lg">
                      {cert.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-slate-400">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                <span
                  className={`w-fit rounded-lg px-3 py-1.5 font-mono text-xs font-semibold sm:shrink-0 ${
                    cert.highlight
                      ? "border border-cyan-400/40 bg-cyan-400/15 text-cyan-200"
                      : "border border-slate-700/80 bg-slate-900/80 text-slate-300"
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
