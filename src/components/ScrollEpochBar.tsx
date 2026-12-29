"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollEpochBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-slate-900/60 pointer-events-none"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full origin-left bg-gradient-to-r from-cyan-400 via-lime-400 to-amber-400 shadow-[0_0_10px_rgba(34,211,238,0.65)]"
      />
    </div>
  );
}
