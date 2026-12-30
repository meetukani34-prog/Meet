"use client";

import { useEffect, useRef, useState } from "react";
import { useBuilder } from "./BuilderContext";

export type SectionPhase = "waiting" | "building" | "done";

interface UseSectionBuildOptions {
  /** Total build animation duration in ms (0.8s–1.2s fast & energetic) */
  durationMs?: number;
  /** Called once right when the section starts building, receiving a build generation token */
  onBuildStart?: (sectionEl: HTMLElement, gen: number) => void;
  /** Trigger when ~20-30% of the section enters viewport */
  threshold?: number;
  rootMargin?: string;
}

/**
 * Shared fast section-build controller:
 * - Defaults to "done" on SSR so first paint & SEO always show crisp final content.
 * - Triggers once when section enters ~25-30% into view.
 * - Includes a hard wall-clock safety timeout so NO section can EVER stay dim or stalled.
 * - Fast scroll past snaps straight to "done". Scroll back up never replays.
 */
export function useSectionBuild({
  durationMs = 950,
  onBuildStart,
  threshold = 0.2,
  rootMargin = "0px 0px -6% 0px",
}: UseSectionBuildOptions = {}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { animationsDisabled, cursorsEnabled, beginSectionBuild, exitCursors } = useBuilder();
  const [phase, setPhase] = useState<SectionPhase>("done");
  const [progress, setProgress] = useState(1);
  const startedRef = useRef(false);
  const onStartRef = useRef(onBuildStart);
  onStartRef.current = onBuildStart;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (animationsDisabled) {
      startedRef.current = true;
      setPhase("done");
      setProgress(1);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0) {
      startedRef.current = true;
      setPhase("done");
      setProgress(1);
      return;
    }

    let rafId = 0;
    let safetyTimer = 0;
    let hiddenAt: number | null = null;

    const completeNow = () => {
      cancelAnimationFrame(rafId);
      if (safetyTimer) window.clearTimeout(safetyTimer);
      startedRef.current = true;
      setProgress(1);
      setPhase("done");
    };

    const runBuild = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const total = cursorsEnabled ? durationMs : Math.min(durationMs, 520);
      const gen = beginSectionBuild();
      setPhase("building");
      setProgress(0);

      requestAnimationFrame(() => onStartRef.current?.(el, gen));

      let startTs = performance.now();

      const onVis = () => {
        if (document.hidden) {
          hiddenAt = performance.now();
        } else if (hiddenAt !== null) {
          startTs += performance.now() - hiddenAt;
          hiddenAt = null;
        }
      };
      document.addEventListener("visibilitychange", onVis);

      // Hard safety watchdog: NEVER allow any section to stay dim or half-built
      safetyTimer = window.setTimeout(() => {
        document.removeEventListener("visibilitychange", onVis);
        completeNow();
        if (cursorsEnabled) exitCursors();
      }, total + 260);

      const step = (now: number) => {
        if (document.hidden) {
          rafId = requestAnimationFrame(step);
          return;
        }
        const p = Math.min(1, Math.max(0, (now - startTs) / total));
        setProgress(p);
        if (p < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          document.removeEventListener("visibilitychange", onVis);
          completeNow();
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (startedRef.current) return;
        if (entry.isIntersecting) {
          runBuild();
          io.disconnect();
        } else if (entry.boundingClientRect.bottom < 80) {
          completeNow();
          io.disconnect();
        }
      },
      { threshold, rootMargin }
    );
    io.observe(el);

    const onScrollFastCheck = () => {
      if (startedRef.current) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 80) {
        completeNow();
        io.disconnect();
      }
    };
    window.addEventListener("scroll", onScrollFastCheck, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      if (safetyTimer) window.clearTimeout(safetyTimer);
      io.disconnect();
      window.removeEventListener("scroll", onScrollFastCheck);
    };
  }, [animationsDisabled, cursorsEnabled, durationMs, threshold, rootMargin, beginSectionBuild, exitCursors]);

  return {
    ref: sectionRef,
    phase,
    building: phase === "building",
    progress,
    isDone: phase === "done",
  };
}
