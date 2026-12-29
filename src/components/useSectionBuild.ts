"use client";

import { useEffect, useRef, useState } from "react";
import { useBuilder } from "./BuilderContext";

export type SectionPhase = "waiting" | "building" | "done";

interface UseSectionBuildOptions {
  /** Total build animation duration in ms (default 1050ms — fast & energetic) */
  durationMs?: number;
  /** Called once right when the section starts building */
  onBuildStart?: (sectionEl: HTMLElement) => void;
  /** Intersection threshold (default 0.25) */
  threshold?: number;
}

/**
 * Coordinates a single fast build animation when a section scrolls ~25% into view.
 * - Safe for SSR: starts "done" on server so content is visible if JS fails.
 * - Fast scrolling past a section immediately snaps it to "done".
 * - Respects prefers-reduced-motion and the footer "Skip animations" toggle.
 */
export function useSectionBuild({
  durationMs = 1050,
  onBuildStart,
  threshold = 0.22,
}: UseSectionBuildOptions = {}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { animationsDisabled, cursorsEnabled } = useBuilder();
  const [phase, setPhase] = useState<SectionPhase>("done");
  const [progress, setProgress] = useState(1);
  const startedRef = useRef(false);
  const onStartRef = useRef(onBuildStart);
  onStartRef.current = onBuildStart;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (animationsDisabled) {
      setPhase("done");
      setProgress(1);
      startedRef.current = true;
      return;
    }

    // If section is already above or inside viewport when mounted after reload, complete immediately
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0) {
      setPhase("done");
      setProgress(1);
      startedRef.current = true;
      return;
    }

    let rafId = 0;

    const completeNow = () => {
      cancelAnimationFrame(rafId);
      startedRef.current = true;
      setProgress(1);
      setPhase("done");
    };

    const runBuild = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      setPhase("building");
      setProgress(0);
      onStartRef.current?.(el);

      const total = cursorsEnabled ? durationMs : Math.min(durationMs, 650);
      let startTs = performance.now();

      const step = (now: number) => {
        if (document.hidden) {
          startTs = now;
          rafId = requestAnimationFrame(step);
          return;
        }
        const p = Math.min(1, (now - startTs) / total);
        setProgress(p);
        if (p < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setPhase("done");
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
        } else if (entry.boundingClientRect.bottom < 40) {
          // Visitor scrolled fast past this section — finish immediately!
          completeNow();
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);

    const onScrollFastCheck = () => {
      if (startedRef.current) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 40) {
        completeNow();
        io.disconnect();
      }
    };
    window.addEventListener("scroll", onScrollFastCheck, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("scroll", onScrollFastCheck);
    };
  }, [animationsDisabled, cursorsEnabled, durationMs, threshold]);

  return {
    ref: sectionRef,
    phase,
    building: phase === "building",
    progress,
    isDone: phase === "done",
  };
}
