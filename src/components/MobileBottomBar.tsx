"use client";

import { Rocket, FileText, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/content";

interface MobileBottomBarProps {
  onResumeClick: () => void;
}

export function MobileBottomBar({ onResumeClick }: MobileBottomBarProps) {
  return (
    <nav
      aria-label="Quick mobile actions"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-800/90 bg-[#0a0e14]/95 px-3 py-2 backdrop-blur-xl md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href="#work"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/90 font-mono text-xs font-semibold text-slate-100 active:bg-slate-800"
        >
          <Rocket className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
          <span>Demos</span>
        </a>

        {SITE_CONFIG.resumePath ? (
          <a
            href={SITE_CONFIG.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-cyan-400 font-mono text-xs font-bold text-slate-950 active:bg-cyan-300"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Résumé</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={onResumeClick}
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-cyan-400 font-mono text-xs font-bold text-slate-950 active:bg-cyan-300"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Résumé</span>
          </button>
        )}

        <a
          href="#contact"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/90 font-mono text-xs font-semibold text-slate-100 active:bg-slate-800"
        >
          <Mail className="h-3.5 w-3.5 text-lime-300" aria-hidden="true" />
          <span>Contact</span>
        </a>
      </div>
    </nav>
  );
}
