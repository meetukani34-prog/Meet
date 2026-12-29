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
  x: number; // viewport px
  y: number; // viewport px
  durationMs?: number;
  click?: boolean;
}

interface CursorState {
  x: number;
  y: number;
  durationMs: number;
  clicking: boolean;
  visible: boolean;
}

interface BuilderContextValue {
  /** True only on desktop (>=768px), fine pointer, no reduced-motion, not skipped */
  cursorsEnabled: boolean;
  /** True if user toggled Skip animations OR prefers-reduced-motion */
  animationsDisabled: boolean;
  /** True if hero initial build is currently running */
  heroBuilding: boolean;
  setHeroBuilding: (val: boolean) => void;
  toggleSkipAnimations: () => void;
  moveCursors: (moves: CursorMove[]) => void;
  /** Move a cursor to the center or corner of an element in current viewport coords */
  moveCursorToElement: (
    id: CursorId,
    el: Element | null,
    opts?: { anchorX?: number; anchorY?: number; durationMs?: number; click?: boolean }
  ) => void;
  /** Return cursors to safe empty black margins for brisk idle roaming */
  sendToIdleMargins: (ids?: CursorId[]) => void;
  /** Hide or show persistent overlay (e.g. during hero initial build when hero renders its own timed layer if desired) */
  setOverlayVisible: (val: boolean) => void;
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
  sendToIdleMargins: () => {},
  setOverlayVisible: () => {},
};

const BuilderContext = createContext<BuilderContextValue>(DEFAULT_CONTEXT);

export function useBuilder() {
  return useContext(BuilderContext);
}

// Safe margin anchors (% of viewport) so idle cursors stay in empty black space
const IDLE_SPOTS: Record<CursorId, { x: number; y: number }[]> = {
  python: [
    { x: 0.03, y: 0.28 },
    { x: 0.04, y: 0.56 },
    { x: 0.025, y: 0.41 },
  ],
  pandas: [
    { x: 0.93, y: 0.24 },
    { x: 0.92, y: 0.46 },
    { x: 0.94, y: 0.34 },
  ],
  react: [
    { x: 0.035, y: 0.72 },
    { x: 0.05, y: 0.82 },
    { x: 0.025, y: 0.64 },
  ],
  supabase: [
    { x: 0.91, y: 0.74 },
    { x: 0.935, y: 0.61 },
    { x: 0.895, y: 0.83 },
  ],
  gemini: [
    { x: 0.91, y: 0.14 },
    { x: 0.86, y: 0.12 },
    { x: 0.93, y: 0.19 },
  ],
};

export function BuilderProvider({ children }: { children: ReactNode }) {
  const [cursorsEnabled, setCursorsEnabled] = useState(false);
  const [animationsDisabled, setAnimationsDisabled] = useState(false);
  const [heroBuilding, setHeroBuilding] = useState(false);
  const [overlayVisible, setOverlayVisible] = useState(true);
  const idleTickRef = useRef(0);
  const busyUntilRef = useRef<Record<CursorId, number>>({
    python: 0,
    pandas: 0,
    react: 0,
    supabase: 0,
    gemini: 0,
  });

  const [cursors, setCursors] = useState<Record<CursorId, CursorState>>({
    python: { x: 48, y: 240, durationMs: 320, clicking: false, visible: false },
    pandas: { x: 1280, y: 200, durationMs: 320, clicking: false, visible: false },
    react: { x: 64, y: 620, durationMs: 320, clicking: false, visible: false },
    supabase: { x: 1260, y: 640, durationMs: 320, clicking: false, visible: false },
    gemini: { x: 1200, y: 120, durationMs: 320, clicking: false, visible: false },
  });

  // Evaluate capabilities & saved skip preference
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
    const now = performance.now();
    setCursors((prev) => {
      const next = { ...prev };
      for (const m of moves) {
        const dur = m.durationMs ?? 320;
        busyUntilRef.current[m.id] = Math.max(busyUntilRef.current[m.id], now + dur + 250);
        next[m.id] = {
          x: m.x,
          y: m.y,
          durationMs: dur,
          clicking: Boolean(m.click),
          visible: true,
        };
      }
      return next;
    });

    // Clear click pulse quickly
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
      }, 240);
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
      const ax = opts?.anchorX ?? 0.5;
      const ay = opts?.anchorY ?? 0.5;
      moveCursors([
        {
          id,
          x: Math.max(12, Math.min(window.innerWidth - 96, rect.left + rect.width * ax)),
          y: Math.max(72, Math.min(window.innerHeight - 68, rect.top + rect.height * ay)),
          durationMs: opts?.durationMs ?? 310,
          click: opts?.click,
        },
      ]);
    },
    [moveCursors]
  );

  const sendToIdleMargins = useCallback(
    (ids?: CursorId[]) => {
      const list = ids ?? CURSOR_LIST.map((c) => c.id);
      const tick = idleTickRef.current++;
      const w = window.innerWidth;
      const h = window.innerHeight;
      setCursors((prev) => {
        const next = { ...prev };
        for (const id of list) {
          const spots = IDLE_SPOTS[id];
          const spot = spots[tick % spots.length];
          next[id] = {
            ...next[id],
            x: Math.round(spot.x * w),
            y: Math.round(spot.y * h),
            durationMs: 1100,
            clicking: false,
            visible: true,
          };
        }
        return next;
      });
    },
    []
  );

  // Brisk idle roaming whenever cursors aren't busy building a section
  useEffect(() => {
    if (!cursorsEnabled || heroBuilding) return;

    // Show cursors gently in safe margins right away
    sendToIdleMargins();

    const interval = window.setInterval(() => {
      if (document.hidden) return;
      const now = performance.now();
      const idleIds = CURSOR_LIST.map((c) => c.id).filter(
        (id) => now > busyUntilRef.current[id]
      );
      if (idleIds.length > 0) {
        sendToIdleMargins(idleIds);
      }
    }, 2200);

    return () => clearInterval(interval);
  }, [cursorsEnabled, heroBuilding, sendToIdleMargins]);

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
        sendToIdleMargins,
        setOverlayVisible,
      }}
    >
      {children}

      {/* Persistent desktop Figma-style cursor overlay traveling across ALL sections */}
      {cursorsEnabled && overlayVisible && (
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
                  opacity: st.visible ? 0.94 : 0,
                  transition: `transform ${st.durationMs}ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease`,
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
