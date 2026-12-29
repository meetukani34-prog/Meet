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
  "Source: static verified portfolio data (src/content.ts) — NOT an LLM/AI.",
  "Click any prompt chip below to inspect facts.",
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
    <div className="overflow-hidden rounded-2xl border border-slate-700/90 bg-[#070b10]">
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
          <Terminal className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
          <span>meet-ukani@model-lab:~</span>
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-[32px] items-center gap-1 rounded-md border border-slate-700 bg-slate-950/60 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-200"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Reset
        </button>
      </div>

      {/* Prompt chips */}
      <div className="border-b border-slate-800/80 bg-[#0b1017] p-3 sm:p-4">
        <p className="mb-2.5 font-mono text-[11px] text-slate-400">
          Suggested prompts (local JSON lookup only):
        </p>
        <div className="flex flex-wrap gap-2">
          {TERMINAL_PROMPTS.map((prompt) => (
            <button
              key={prompt.id}
              type="button"
              onClick={() => runPrompt(prompt)}
              disabled={Boolean(typingText)}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition disabled:opacity-50 ${
                activePromptId === prompt.id
                  ? "border-cyan-400 bg-cyan-400/20 text-cyan-200"
                  : "border-slate-700 bg-slate-900/80 text-slate-200 hover:border-cyan-400/60 hover:text-cyan-200"
              }`}
            >
              <CornerDownLeft className="h-3 w-3 text-cyan-400" aria-hidden="true" />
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
            <p className="text-lime-300">
              <span className="text-slate-500">$ </span>
              {entry.query}
            </p>
            <div className="space-y-1 border-l-2 border-cyan-500/40 pl-3 text-slate-200">
              {entry.lines.map((line, i) => (
                <p key={i} className="break-words">
                  {line}
                </p>
              ))}
              {entry.typing && (
                <span className="inline-block h-3.5 w-2 animate-pulse bg-cyan-400 align-middle" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
