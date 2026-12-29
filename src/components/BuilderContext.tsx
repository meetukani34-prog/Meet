"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type CursorId = "python" | "pandas" | "react" | "supabase" | "gemini";

export interface CursorMeta {
  id: CursorId;
  label: string;
  bg: string;
  text: string;
  arrowFill: string;
}

export const CURSOR_LIST: CursorMeta[] = [
  { id: "python", label: "Python", bg: "#EA580C", text: "#F5EAD6", arrowFill: "#F97316" },
  { id: "pandas", label: "pandas", bg: "#F5EAD6", text: "#050505", arrowFill: "#F5EAD6" },
  { id: "react", label: "React", bg: "#B8A98F", text: "#050505", arrowFill: "#B8A98F" },
  { id: "supabase", label: "Supabase", bg: "#4ADE80", text: "#050505", arrowFill: "#4ADE80" },
  { id: "gemini", label: "Gemini API", bg: "#F9A8D4", text: "#050505", arrowFill: "#F9A8D4" },
];

export interface CursorMove {
  id: CursorId;
  x: number;
  y: number;
  durationMs?: number;
  click?: boolean;
  visible?: boolean;
}

interface CursorState {
  x: number;
  y: number;
  durationMs: number;
  clicking: boolean;
  visible: boolean;
}

interface BuilderContextValue {
  cursorsEnabled: boolean;
  animationsDisabled: boolean;
  heroBuilding: boolean;
  setHeroBuilding: (val: boolean) => void;
  toggleSkipAnimations: () => void;
  moveCursors: (moves: CursorMove[]) => void;
  moveCursorToElement: (
    id: CursorId,
    el: Element | null,
    opts?: { anchorX?: number; anchorY?: number; durationMs?: number; click?: boolean }
  ) => void;
  /** Gracefully fly cursors off-stage and fade them out so they NEVER park over text or clip at edges */
  exitCursors: (ids?: CursorId[]) => void;
}

const SKIP_KEY = "mu_skip_anims_v1";

const DEFAULT_CONTEXT: BuilderContextValue = {
  cursorsEnabled: false,
  animationsDisabled: false,
  heroBuilding: false,
  setHeroBuilding: () => {},
  toggleSkipAnimations: () => {},
  moveCursors: () => {},
  moveCursorToElement: () => {},
  exitCursors: () => {},
};

const BuilderContext = createContext<BuilderContextValue>(DEFAULT_CONTEXT);

export function useBuilder() {
  return useContext(BuilderContext);
}

export function BuilderProvider({ children }: { children: ReactNode }) {
  const [cursorsEnabled, setCursorsEnabled] = useState(false);
  const [animationsDisabled, setAnimationsDisabled] = useState(false);
  const [heroBuilding, setHeroBuilding] = useState(false);
  const exitTimersRef = useRef<Partial<Record<CursorId, ReturnType<typeof setTimeout>>>>({});

  const [cursors, setCursors] = useState<Record<CursorId, CursorState>>({
    python: { x: -80, y: 200, durationMs: 280, clicking: false, visible: false },
    pandas: { x: 1520, y: 200, durationMs: 280, clicking: false, visible: false },
    react: { x: -80, y: 500, durationMs: 280, clicking: false, visible: false },
    supabase: { x: 1520, y: 500, durationMs: 280, clicking: false, visible: false },
    gemini: { x: 1200, y: -40, durationMs: 280, clicking: false, visible: false },
  });

  useEffect(() => {
    const evaluate = () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let savedSkip = false;
      try {
        savedSkip = localStorage.getItem(SKIP_KEY) === "1";
      } catch {
        savedSkip = false;
      }
      const disabled = reduced || savedSkip;
      setAnimationsDisabled(disabled);

      const desktopFine =
        window.innerWidth >= 768 &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches;

      setCursorsEnabled(!disabled && desktopFine);
    };

    evaluate();
    window.addEventListener("resize", evaluate);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", evaluate);
    return () => {
      window.removeEventListener("resize", evaluate);
      mq.removeEventListener("change", evaluate);
    };
  }, []);

  const toggleSkipAnimations = useCallback(() => {
    setAnimationsDisabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(SKIP_KEY, next ? "1" : "0");
      } catch {
        // ignore
      }
      const desktopFine =
        window.innerWidth >= 768 &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches;
      setCursorsEnabled(!next && desktopFine);
      return next;
    });
  }, []);

  const moveCursors = useCallback((moves: CursorMove[]) => {
    setCursors((prev) => {
      const next = { ...prev };
      for (const m of moves) {
        if (exitTimersRef.current[m.id]) {
          clearTimeout(exitTimersRef.current[m.id]);
          delete exitTimersRef.current[m.id];
        }
        const dur = m.durationMs ?? 290;
        next[m.id] = {
          x: Math.max(16, Math.min(window.innerWidth - 135, m.x)),
          y: Math.max(72, Math.min(window.innerHeight - 56, m.y)),
          durationMs: dur,
          clicking: Boolean(m.click),
          visible: m.visible ?? true,
        };
      }
      return next;
    });

    const clickIds = moves.filter((m) => m.click).map((m) => m.id);
    if (clickIds.length > 0) {
      window.setTimeout(() => {
        setCursors((prev) => {
          const next = { ...prev };
          for (const id of clickIds) {
            next[id] = { ...next[id], clicking: false };
          }
          return next;
        });
      }, 210);
    }
  }, []);

  const moveCursorToElement = useCallback(
    (
      id: CursorId,
      el: Element | null,
      opts?: { anchorX?: number; anchorY?: number; durationMs?: number; click?: boolean }
    ) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // Ignore off-screen targets so cursors never clip behind viewport edges
      if (rect.bottom < 40 || rect.top > window.innerHeight - 20) return;
      const ax = opts?.anchorX ?? 0.5;
      const ay = opts?.anchorY ?? 0.5;
      moveCursors([
        {
          id,
          x: rect.left + rect.width * ax,
          y: rect.top + rect.height * ay,
          durationMs: opts?.durationMs ?? 290,
          click: opts?.click,
          visible: true,
        },
      ]);
    },
    [moveCursors]
  );

  // Fade cursors cleanly away toward nearest horizontal edge after finishing a section
  const exitCursors = useCallback((ids?: CursorId[]) => {
    const list = ids ?? CURSOR_LIST.map((c) => c.id);
    setCursors((prev) => {
      const next = { ...prev };
      for (const id of list) {
        const cur = prev[id];
        const goLeft = cur.x < window.innerWidth / 2;
        next[id] = {
          ...cur,
          x: goLeft ? Math.max(16, cur.x - 24) : Math.min(window.innerWidth - 135, cur.x + 24),
          durationMs: 300,
          clicking: false,
          visible: false,
        };
      }
      return next;
    });
  }, []);

  return (
    <BuilderContext.Provider
      value={{
        cursorsEnabled,
        animationsDisabled,
        heroBuilding,
        setHeroBuilding,
        toggleSkipAnimations,
        moveCursors,
        moveCursorToElement,
        exitCursors,
      }}
    >
      {children}

      {/* Persistent desktop Figma-style cursor overlay — never clips, never parks statically over text */}
      {cursorsEnabled && !heroBuilding && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 hidden overflow-hidden md:block"
        >
          {CURSOR_LIST.map((meta) => {
            const st = cursors[meta.id];
            return (
              <div
                key={meta.id}
                className="pointer-events-none fixed top-0 left-0 will-change-transform"
                style={{
                  transform: `translate3d(${st.x}px, ${st.y}px, 0) scale(${
                    st.clicking ? 0.84 : 1
                  })`,
                  opacity: st.visible ? 0.96 : 0,
                  transition: `transform ${st.durationMs}ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease`,
                }}
              >
                <div className="flex flex-col items-start">
                  <svg
                    width="15"
                    height="17"
                    viewBox="0 0 16 18"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)]"
                  >
                    <path
                      d="M1.4 1.3L14.2 8.2L7.9 9.9L5.4 16.2L1.4 1.3Z"
                      fill={meta.arrowFill}
                      stroke="#050505"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    className="-mt-0.5 ml-3 inline-flex items-center whitespace-nowrap rounded-md px-2 py-0.5 font-sans text-[11px] font-semibold leading-tight shadow-[0_6px_18px_rgba(0,0,0,0.65)]"
                    style={{ backgroundColor: meta.bg, color: meta.text }}
                  >
                    {meta.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </BuilderContext.Provider>
  );
}
