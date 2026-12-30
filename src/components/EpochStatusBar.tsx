"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { SITE_CONFIG } from "@/content";

export function EpochStatusBar() {
  const [epoch, setEpoch] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(100, Math.round((window.scrollY / maxScroll) * 100)));
      setEpoch(pct);
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  return (
    <div
      role="region"
      aria-label="Status bar and quick links"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#F5EAD6]/14 bg-[#0b0a08]/78 backdrop-blur-xl backdrop-saturate-150"
    >
      <div className="mx-auto flex h-10 max-w-[1400px] items-center justify-between px-3 font-mono text-[11px] text-[#CFC0A6] sm:px-5 lg:px-8">
        {/* Left: live scroll epoch indicator */}
        <div className="flex shrink-0 items-center gap-2 whitespace-nowrap">
          <span className="h-2 w-2 rounded-full bg-[#F97316] shadow-[0_0_8px_rgba(249,115,22,0.75)]" aria-hidden="true" />
          <span className="tabular-nums text-[#F5EAD6]/90">
            epoch <span className="font-semibold text-[#F5EAD6]">{epoch}</span>/100
          </span>
        </div>

        {/* Right: email copy + Resume + GitHub + LinkedIn */}
        <div className="flex h-full items-center divide-x divide-[#F5EAD6]/12">
          <button
            type="button"
            onClick={handleCopy}
            title={`Copy ${SITE_CONFIG.email}`}
            className="flex h-full cursor-pointer items-center gap-1.5 px-2.5 text-[#CFC0A6] transition hover:text-[#F97316] sm:px-3.5"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
                <span className="hidden text-[#F97316] sm:inline">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">{SITE_CONFIG.email}</span>
              </>
            )}
          </button>

          <a
            href={SITE_CONFIG.resumePath ?? "/resume/meet-ukani-resume.pdf"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-full items-center gap-1.5 whitespace-nowrap px-2.5 text-[#CFC0A6] transition hover:text-[#F97316] sm:px-3.5"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
            className="flex h-full items-center justify-center px-2.5 text-[#CFC0A6] transition hover:text-[#F97316] sm:px-3.5"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
            </svg>
          </a>

          <a
            href={SITE_CONFIG.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            className="flex h-full items-center justify-center px-2.5 text-[#CFC0A6] transition hover:text-[#F97316] sm:px-3.5"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
