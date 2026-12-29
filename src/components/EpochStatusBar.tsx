"use client";

import { useEffect, useState } from "react";
import { Copy, Check, Mail, Rocket, FileText } from "lucide-react";
import { SITE_CONFIG } from "@/content";

interface EpochStatusBarProps {
  onResumeClick: () => void;
}

export function EpochStatusBar({ onResumeClick }: EpochStatusBarProps) {
  const [epoch, setEpoch] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.round(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
      setEpoch(pct);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#221e19] bg-[#050505]/95 backdrop-blur-md">
      {/* Desktop status bar */}
      <div className="mx-auto hidden h-11 max-w-[1440px] items-center justify-between px-8 font-mono text-xs md:flex lg:px-12">
        <div className="flex items-center gap-2.5 text-[#B8A98F]">
          <span className="h-2 w-2 rounded-full bg-[#F97316]" aria-hidden="true" />
          <span>
            epoch{" "}
            <strong className="font-semibold text-[#F5EAD6]">{epoch}</strong>/100
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 text-[#B8A98F] transition hover:text-[#F97316]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
              <span className="text-[#F5EAD6]">Copied {SITE_CONFIG.email}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{SITE_CONFIG.email}</span>
            </>
          )}
        </button>
      </div>

      {/* Mobile sticky action bar (Demos / Résumé / Contact) */}
      <nav
        aria-label="Quick mobile actions"
        className="mx-auto grid max-w-md grid-cols-3 gap-2 px-3 py-2 md:hidden"
      >
        <a
          href="#work"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#2f2922] bg-[#111111] font-mono text-xs font-semibold text-[#F5EAD6]"
        >
          <Rocket className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
          <span>Demos</span>
        </a>

        {SITE_CONFIG.resumePath ? (
          <a
            href={SITE_CONFIG.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#F97316] font-mono text-xs font-bold text-[#050505]"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={onResumeClick}
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#F97316] font-mono text-xs font-bold text-[#050505]"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </button>
        )}

        <a
          href="#contact"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-[#2f2922] bg-[#111111] font-mono text-xs font-semibold text-[#F5EAD6]"
        >
          <Mail className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
          <span>Contact</span>
        </a>
      </nav>
    </div>
  );
}
