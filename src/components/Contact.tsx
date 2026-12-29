"use client";

import { useState } from "react";
import { Mail, Copy, Check, ArrowUpRight, FileText } from "lucide-react";
import { CONTACT, SITE_CONFIG } from "@/content";
import { useBuilder } from "./BuilderContext";
import { useSectionBuild } from "./useSectionBuild";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const { moveCursorToElement, sendToIdleMargins, cursorsEnabled } = useBuilder();

  const { ref, building, progress } = useSectionBuild({
    durationMs: 1000,
    onBuildStart: (el) => {
      if (!cursorsEnabled) return;
      const heading = el.querySelector("h2");
      const btnCopy = el.querySelector("[data-contact-copy]");
      const btnRes = el.querySelector("[data-contact-resume]");
      moveCursorToElement("gemini", heading, { anchorX: 0.55, anchorY: 0.5, durationMs: 280 });
      window.setTimeout(() => {
        moveCursorToElement("python", btnCopy, { durationMs: 280, click: true });
        moveCursorToElement("react", btnRes, { durationMs: 320, click: true });
      }, 360);
      window.setTimeout(() => sendToIdleMargins(), 980);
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
    ? CONTACT.heading.slice(0, Math.floor(Math.min(1, progress / 0.62) * CONTACT.heading.length))
    : CONTACT.heading;

  const btnEase = 1 - Math.pow(1 - Math.max(0, Math.min(1, (progress - 0.32) / 0.4)), 3);

  return (
    <section
      id="contact"
      ref={ref}
      className="scroll-mt-20 border-b border-[#221e19] bg-[#050505] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F97316]">
          09 // CONTACT
        </p>

        <h2 className="mt-3 font-condensed text-[clamp(2.6rem,6.5vw,4.8rem)] uppercase leading-[0.95] tracking-[0.01em] text-[#F5EAD6]">
          <span className="sr-only">{CONTACT.heading}</span>
          <span aria-hidden="true">
            {typedHeading}
            {building && progress < 0.65 && (
              <span className="ml-0.5 inline-block h-[0.9em] w-[3px] animate-pulse bg-[#F97316] align-middle" />
            )}
          </span>
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#CFC0A6] sm:text-lg">
          {CONTACT.copy}
        </p>

        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
          style={
            building
              ? {
                  opacity: Math.max(0.2, btnEase),
                  transform: `translate3d(0, ${(1 - btnEase) * 14}px, 0)`,
                }
              : undefined
          }
        >
          <button
            type="button"
            data-contact-copy
            onClick={handleCopy}
            className="inline-flex min-h-[50px] cursor-pointer items-center gap-2 rounded-full bg-[#F97316] px-7 py-3 font-mono text-sm font-bold text-[#050505] transition hover:bg-[#fb923c]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="inline-flex min-h-[50px] items-center gap-2 rounded-full border border-[#3a332a] bg-[#111111] px-6 py-3 font-mono text-xs font-semibold text-[#F5EAD6] transition hover:border-[#F97316] hover:text-[#F97316] sm:text-sm"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{SITE_CONFIG.email}</span>
          </a>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#2f2922] bg-[#111111] px-5 py-2 font-mono text-xs text-[#F5EAD6] transition hover:border-[#F97316] hover:text-[#F97316]"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={SITE_CONFIG.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#2f2922] bg-[#111111] px-5 py-2 font-mono text-xs text-[#F5EAD6] transition hover:border-[#F97316] hover:text-[#F97316]"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            data-contact-resume
            href={SITE_CONFIG.resumePath ?? "/resume/meet-ukani-resume.pdf"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#F5EAD6]/55 bg-transparent px-5 py-2 font-mono text-xs text-[#F5EAD6] transition hover:border-[#F97316] hover:text-[#F97316]"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </section>
  );
}
