"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { SITE_CONFIG } from "@/content";

export function ReadActions() {
  const [copied, setCopied] = useState(false);
  const [resumeHint, setResumeHint] = useState(false);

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
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex h-10 items-center gap-2 bg-cyan-400 px-4 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy email</span>
            </>
          )}
        </button>

        {SITE_CONFIG.resumePath ? (
          <a
            href={SITE_CONFIG.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center border border-slate-700 bg-transparent px-4 text-xs font-semibold text-slate-100 transition hover:border-cyan-400 hover:text-cyan-300"
          >
            Download résumé
          </a>
        ) : (
          <button
            type="button"
            onClick={() => {
              setResumeHint(true);
              setTimeout(() => setResumeHint(false), 4000);
            }}
            className="inline-flex h-10 items-center border border-slate-700 bg-transparent px-4 text-xs font-semibold text-slate-100 transition hover:border-cyan-400 hover:text-cyan-300"
          >
            Download résumé
          </button>
        )}
      </div>

      {resumeHint && (
        <p className="mt-3 font-mono text-xs text-amber-300">
          Add your PDF at public/resume/Meet_Ukani_Resume.pdf and set resumePath in src/content.ts.
        </p>
      )}
    </div>
  );
}
