"use client";

import { useEffect, useRef } from "react";

export function EmbeddingCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isSmallMobile = window.innerWidth < 640;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = isSmallMobile ? 22 : 48;
    const width = () => canvas.width / dpr;
    const height = () => canvas.height / dpr;

    const nodes = Array.from({ length: count }, (_, i) => {
      const cluster = i % 3;
      const baseX = cluster === 0 ? 0.25 : cluster === 1 ? 0.72 : 0.5;
      const baseY = cluster === 0 ? 0.35 : cluster === 1 ? 0.32 : 0.72;
      return {
        x: (baseX + (Math.random() - 0.5) * 0.45) * width(),
        y: (baseY + (Math.random() - 0.5) * 0.45) * height(),
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.8 + 1.1,
        color:
          cluster === 0
            ? "rgba(34, 211, 238, 0.55)"
            : cluster === 1
            ? "rgba(163, 230, 53, 0.4)"
            : "rgba(245, 158, 11, 0.38)",
      };
    });

    const draw = () => {
      const w = width();
      const h = height();
      ctx.clearRect(0, 0, w, h);

      // Draw subtle embedding edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 115) {
            ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - dist / 115) * 0.14})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const n of nodes) {
        ctx.fillStyle = n.color;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (!isVisible) return;
      const w = width();
      const h = height();
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 10 || n.x > w - 10) n.vx *= -1;
        if (n.y < 10 || n.y > h - 10) n.vy *= -1;
      }
      draw();
      rafId = requestAnimationFrame(tick);
    };

    draw();

    if (reducedMotion || isSmallMobile) {
      window.addEventListener("resize", () => {
        resize();
        draw();
      });
      return () => {
        cancelAnimationFrame(rafId);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(tick);
        } else {
          cancelAnimationFrame(rafId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const onResize = () => {
      resize();
      draw();
    };
    window.addEventListener("resize", onResize);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
    />
  );
}
