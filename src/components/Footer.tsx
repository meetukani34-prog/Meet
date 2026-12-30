"use client";

import { Sparkles } from "lucide-react";
import { CONTACT } from "@/content";
import { useBuilder } from "./BuilderContext";

export function Footer() {
  const { animationsDisabled, toggleSkipAnimations } = useBuilder();

  return (
    <footer className="bg-[#050505] py-4 sm:py-5">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 px-5 sm:flex-row sm:px-8 lg:px-10">
        <p className="text-center font-mono text-xs text-[#CFC0A6] sm:text-left">
          {CONTACT.footerLine}
        </p>

        <button
          type="button"
          onClick={toggleSkipAnimations}
          className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[#2a251e] bg-[#111111] px-4 font-mono text-[11px] text-[#CFC0A6] transition hover:border-[#F97316] hover:text-[#F5EAD6]"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
          <span>{animationsDisabled ? "Play animations" : "Skip animations"}</span>
        </button>
      </div>
    </footer>
  );
}
