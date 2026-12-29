"use client";

import { useEffect, useRef, useState } from "react";
import { useBuilder } from "./BuilderContext";

export type SectionPhase = "waiting" | "building" | "done";

interface UseSectionBuildOptions {
  /** Total build animation duration in ms (0.8s–1.2s fast & energetic) */
  durationMs?: number;
  /** Called once right when the section starts building */
  onBuildStart?: (sectionEl: HTMLElement) => void;
  /** Trigger early as the section enters the viewport */
  threshold?: number;
  rootMargin?: string;
}

/**
 * Coordinates a single fast build animation right as a section enters the viewport.
 * - Starts "done" on SSR so content is always visible for SEO / no-JS.
 * - Fast scroll past a section instantly snaps it to "done".
 * - Scrolling back up never replays.
 */
export function useSectionBuild({
  durationMs = 1000,
  onBuildStart,
  threshold = 0.08,
  rootMargin = "0px 0px -10% 0px",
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
      // Slight delay so React commits visible starting frame before cursor positions compute
      requestAnimationFrame(() => onStartRef.current?.(el));

      const total = cursorsEnabled ? durationMs : Math.min(durationMs, 600);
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
      io.disconnect();
      window.removeEventListener("scroll", onScrollFastCheck);
    };
  }, [animationsDisabled, cursorsEnabled, durationMs, threshold, rootMargin]);

  return {
    ref: sectionRef,
    phase,
    building: phase === "building",
    progress,
    isDone: phase === "done",
  };
}
