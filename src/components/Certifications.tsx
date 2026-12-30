"use client";

import { ShieldCheck, Award } from "lucide-react";
import { CERTIFICATIONS } from "@/content";
import { useBuilder } from "./BuilderContext";
import { useSectionBuild } from "./useSectionBuild";

export function Certifications() {
  const { moveCursorToElement, scheduleCursorStep, exitCursors, cursorsEnabled } = useBuilder();

  const { ref, building, progress } = useSectionBuild({
    durationMs: 880,
    onBuildStart: (el, gen) => {
      if (!cursorsEnabled) return;
      const rows = el.querySelectorAll("[data-cert-row]");
      if (rows[0]) moveCursorToElement("python", rows[0], { anchorX: 0.85, anchorY: 0.0, offsetY: -16, durationMs: 220 });
      scheduleCursorStep(() => {
        if (rows[rows.length - 1]) {
          moveCursorToElement("python", rows[rows.length - 1], { anchorX: 0.85, anchorY: 0.0, offsetY: -14, durationMs: 260 });
        }
      }, 280, gen);
      scheduleCursorStep(() => exitCursors(), 820, gen);
    },
  });

  return (
    <section
      id="certifications"
      ref={ref}
      className="scroll-mt-20 border-b border-[#221e19] bg-[#050505] py-7 sm:py-9"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
          05 // CREDENTIALS
        </p>
        <h2 className="mt-1.5 font-condensed text-[clamp(2.1rem,4vw,3.1rem)] uppercase leading-[0.96] tracking-[0.01em] text-[#F5EAD6]">
          Certifications
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-[#CFC0A6]">
          Public listing displays certification title, issuer, score and year —
          credential IDs are intentionally omitted for privacy.
        </p>

        <div className="mt-5 overflow-hidden rounded-2xl border border-[#26221c] bg-[#111111]">
          <div className="divide-y divide-[#221e19]">
            {CERTIFICATIONS.map((cert, idx) => {
              const p = Math.max(0, Math.min(1, (progress - idx * 0.09) / 0.45));
              const ease = 1 - Math.pow(1 - p, 3);
              return (
                <div
                  key={cert.name}
                  data-cert-row
                  className={`flex flex-col gap-3 p-5 transition sm:flex-row sm:items-center sm:justify-between ${
                    cert.highlight ? "bg-[#171411]" : "hover:bg-[#151515]"
                  }`}
                  style={
                    building
                      ? {
                          transform: `translate3d(${(1 - ease) * -22}px, 0, 0)`,
                          opacity: Math.max(0.55, ease),
                        }
                      : undefined
                  }
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                        cert.highlight
                          ? "border-[#F97316]/50 bg-[#F97316]/14 text-[#F97316]"
                          : "border-[#2e2922] bg-[#0a0a0a] text-[#CFC0A6]"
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
                      <p className="mt-0.5 font-mono text-xs text-[#CFC0A6]">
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
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
