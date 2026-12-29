"use client";

import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
}

export function MagneticButton({
  children,
  className = "",
  strength = 0.32,
  href,
  target,
  rel,
  onClick,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 240, damping: 16, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 240, damping: 16, mass: 0.35 });

  const reset = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only apply magnetic pull for real mouse/trackpad hover on desktop — never touch/mobile!
    if (e.pointerType !== "mouse") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * strength);
    rawY.set(dy * strength);
  };

  const handleClick = () => {
    reset();
    onClick?.();
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onBlur={reset}
      style={{ x, y }}
      className="block w-full will-change-transform sm:inline-block sm:w-auto"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          onClick={handleClick}
          className={className}
        >
          {children}
        </a>
      ) : (
        <button type="button" onClick={handleClick} className={className}>
          {children}
        </button>
      )}
    </motion.div>
  );
}
