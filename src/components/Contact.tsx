"use client";

import { useState } from "react";
import { Mail, Copy, Check, ArrowUpRight, FileText } from "lucide-react";
import { CONTACT, SITE_CONFIG } from "@/content";

interface ContactProps {
  onResumeClick: () => void;
}

export function Contact({ onResumeClick }: ContactProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback: open mailto if clipboard API is unavailable
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-b border-slate-800/80 bg-[#0d131d] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-lime-300">
          09 // CONTACT
        </p>

        <h2 className="mt-4 font-display text-[clamp(2.4rem,6.5vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white">
          {CONTACT.heading}
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {CONTACT.copy}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[52px] items-center gap-2 rounded-xl bg-cyan-400 px-6 py-3 font-mono text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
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
            className="inline-flex min-h-[52px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-5 py-3 font-mono text-xs font-semibold text-slate-100 transition hover:border-cyan-400/60 hover:text-cyan-200 sm:text-sm"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{SITE_CONFIG.email}</span>
          </a>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-700/90 bg-slate-950/60 px-4 py-2 font-mono text-xs text-slate-200 transition hover:border-cyan-400/60 hover:text-cyan-200"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            href={SITE_CONFIG.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-700/90 bg-slate-950/60 px-4 py-2 font-mono text-xs text-slate-200 transition hover:border-cyan-400/60 hover:text-cyan-200"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          {SITE_CONFIG.resumePath ? (
            <a
              href={SITE_CONFIG.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-700/90 bg-slate-950/60 px-4 py-2 font-mono text-xs text-slate-200 transition hover:border-lime-400/60 hover:text-lime-200"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onResumeClick}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-700/90 bg-slate-950/60 px-4 py-2 font-mono text-xs text-slate-200 transition hover:border-lime-400/60 hover:text-lime-200"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
