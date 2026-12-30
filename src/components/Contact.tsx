"use client";

import { useState } from "react";
import { Copy, Check, ArrowUpRight, FileText } from "lucide-react";
import { CONTACT, SITE_CONFIG } from "@/content";
import { useBuilder } from "./BuilderContext";
import { useSectionBuild } from "./useSectionBuild";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const { moveCursorToElement, scheduleCursorStep, exitCursors, cursorsEnabled } = useBuilder();

  const { ref, building, progress } = useSectionBuild({
    durationMs: 900,
    onBuildStart: (el, gen) => {
      if (!cursorsEnabled) return;
      const heading = el.querySelector("h2");
      const btnCopy = el.querySelector("[data-contact-copy]");
      const btnRes = el.querySelector("[data-contact-resume]");
      moveCursorToElement("gemini", heading, { anchorX: 0.72, anchorY: 0.0, offsetY: -18, durationMs: 220 });
      scheduleCursorStep(() => {
        moveCursorToElement("python", btnCopy, { anchorX: 0.5, anchorY: 0.0, offsetY: -18, durationMs: 230, click: true });
        moveCursorToElement("react", btnRes, { anchorX: 0.5, anchorY: 0.0, offsetY: -18, durationMs: 250, click: true });
      }, 280, gen);
      scheduleCursorStep(() => exitCursors(), 840, gen);
    },
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  const typedHeading = building
    ? CONTACT.heading.slice(0, Math.floor(Math.min(1, progress / 0.6) * CONTACT.heading.length))
    : CONTACT.heading;

  const btnEase = 1 - Math.pow(1 - Math.max(0, Math.min(1, (progress - 0.28) / 0.38)), 3);

  return (
    <section
      id="contact"
      ref={ref}
      className="scroll-mt-20 border-b border-[#221e19] bg-[#050505] py-7 sm:py-9"
    >
      <div className="mx-auto max-w-[1400px] px-5 text-center sm:px-8 lg:px-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
          09 // CONTACT
        </p>

        <h2 className="mt-2 font-condensed text-[clamp(2.3rem,5.2vw,4rem)] uppercase leading-[0.95] tracking-[0.01em] text-[#F5EAD6]">
          <span className="sr-only">{CONTACT.heading}</span>
          <span aria-hidden="true">
            {typedHeading}
            {building && progress < 0.64 && (
              <span className="ml-0.5 inline-block h-[0.9em] w-[3px] animate-pulse bg-[#F97316] align-middle" />
            )}
          </span>
        </h2>

        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#CFC0A6]">
          {CONTACT.copy}
        </p>

        {/* ONE clean, zero-duplication action row */}
        <div
          className="mt-6 flex flex-wrap items-center justify-center gap-3"
          style={
            building
              ? { opacity: Math.max(0.55, btnEase), transform: `translate3d(0, ${(1 - btnEase) * 12}px, 0)` }
              : undefined
          }
        >
          <button
            type="button"
            data-contact-copy
            onClick={handleCopy}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-[#F97316] px-6 py-2.5 font-mono text-xs font-bold text-[#050505] transition hover:bg-[#fb923c] sm:text-sm"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>{SITE_CONFIG.email}</span>
              </>
            )}
          </button>

          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-[#2f2922] bg-[#111111] px-5 py-2.5 font-mono text-xs font-semibold text-[#F5EAD6] transition hover:border-[#F97316] hover:text-[#F97316]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={SITE_CONFIG.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-[#2f2922] bg-[#111111] px-5 py-2.5 font-mono text-xs font-semibold text-[#F5EAD6] transition hover:border-[#F97316] hover:text-[#F97316]"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            data-contact-resume
            href={SITE_CONFIG.resumePath ?? "/resume/meet-ukani-resume.pdf"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-[#F5EAD6]/55 bg-transparent px-5 py-2.5 font-mono text-xs font-semibold text-[#F5EAD6] transition hover:border-[#F97316] hover:text-[#F97316]"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
        </div>
      </div>
    </section>
  );
}
