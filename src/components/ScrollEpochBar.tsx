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
      className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-[#141414] pointer-events-none"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full origin-left bg-[#F97316]"
      />
    </div>
  );
}
