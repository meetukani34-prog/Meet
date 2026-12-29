"use client";

import { useEffect, useState } from "react";
import { Terminal, CornerDownLeft, RotateCcw } from "lucide-react";
import { TERMINAL_PROMPTS, type TerminalPrompt } from "@/content";

interface HistoryItem {
  id: string;
  query: string;
  lines: string[];
  typing?: boolean;
}

const INITIAL_LINES = [
  "MODEL LAB Local Lookup Shell v1.0",
  "Source: static verified portfolio data — NOT an LLM/AI.",
  "Click any prompt chip above to inspect facts.",
];

export function AskMeTerminal() {
  const [history, setHistory] = useState<HistoryItem[]>([
    { id: "boot", query: "status --source", lines: INITIAL_LINES },
  ]);
  const [typingText, setTypingText] = useState<string[] | null>(null);
  const [activePromptId, setActivePromptId] = useState<string | null>(null);

  useEffect(() => {
    if (!typingText) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      setHistory((prev) =>
        prev.map((item, i) =>
          i === prev.length - 1 ? { ...item, lines: typingText, typing: false } : item
        )
      );
      setTypingText(null);
      setActivePromptId(null);
      return;
    }

    let lineIdx = 0;
    const id = setInterval(() => {
      lineIdx += 1;
      const slice = typingText.slice(0, lineIdx);
      setHistory((prev) =>
        prev.map((item, i) =>
          i === prev.length - 1
            ? { ...item, lines: slice, typing: lineIdx < typingText.length }
            : item
        )
      );
      if (lineIdx >= typingText.length) {
        clearInterval(id);
        setTypingText(null);
        setActivePromptId(null);
      }
    }, 110);

    return () => clearInterval(id);
  }, [typingText]);

  const runPrompt = (prompt: TerminalPrompt) => {
    if (typingText) return;
    setActivePromptId(prompt.id);
    setHistory((prev) => [
      ...prev,
      { id: `${prompt.id}-${Date.now()}`, query: prompt.query, lines: [], typing: true },
    ]);
    setTypingText(prompt.answer);
  };

  const reset = () => {
    setTypingText(null);
    setActivePromptId(null);
    setHistory([{ id: "boot", query: "status --source", lines: INITIAL_LINES }]);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#2a251e] bg-[#0a0a0a]">
      {/* Window chrome with cream/orange dots */}
      <div className="flex items-center justify-between border-b border-[#221e19] bg-[#111111] px-4 py-2.5">
        <div className="flex items-center gap-3 font-mono text-xs text-[#F5EAD6]">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F97316]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F5EAD6]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#B8A98F]/60" />
          </div>
          <span className="inline-flex items-center gap-1.5">
            <Terminal className="h-3.5 w-3.5 text-[#F97316]" aria-hidden="true" />
            meet-ukani@model-lab:~
          </span>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-full border border-[#322c24] bg-[#0a0a0a] px-3 py-1 font-mono text-[11px] text-[#CFC0A6] transition hover:border-[#F97316] hover:text-[#F5EAD6]"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Reset
        </button>
      </div>

      {/* Prompt chips */}
      <div className="border-b border-[#221e19] bg-[#0d0d0d] p-3 sm:p-4">
        <p className="mb-2.5 font-mono text-[11px] text-[#CFC0A6]">
          Suggested prompts (local lookup only):
        </p>
        <div className="flex flex-wrap gap-2">
          {TERMINAL_PROMPTS.map((prompt) => (
            <button
              key={prompt.id}
              type="button"
              onClick={() => runPrompt(prompt)}
              disabled={Boolean(typingText)}
              className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs transition disabled:opacity-50 ${
                activePromptId === prompt.id
                  ? "border-[#F97316] bg-[#F97316]/18 text-[#F5EAD6]"
                  : "border-[#2f2922] bg-[#111111] text-[#F5EAD6] hover:border-[#F97316] hover:text-[#F97316]"
              }`}
            >
              <CornerDownLeft className="h-3 w-3 text-[#F97316]" aria-hidden="true" />
              {prompt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Terminal output */}
      <div
        role="log"
        aria-live="polite"
        className="max-h-[340px] space-y-4 overflow-y-auto p-4 font-mono text-xs leading-relaxed sm:p-5 sm:text-[13px]"
      >
        {history.map((entry) => (
          <div key={entry.id} className="space-y-1.5">
            <p className="text-[#F97316]">
              <span className="text-[#CFC0A6]">$ </span>
              {entry.query}
            </p>
            <div className="space-y-1 border-l-2 border-[#F97316]/45 pl-3 text-[#F5EAD6]">
              {entry.lines.map((line, i) => (
                <p key={i} className="break-words">
                  {line}
                </p>
              ))}
              {entry.typing && (
                <span className="inline-block h-3.5 w-2 animate-pulse bg-[#F97316] align-middle" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
