"use client";

import { motion, useScroll, useTransform } from "motion/react";

/**
 * RedThread's signature thread as a scroll indicator: a 2px crimson hairline
 * across the very top of the viewport that draws left-to-right with reading
 * progress. GPU-only (`scaleX` on a fixed element), non-interactive, and hidden
 * from assistive tech. Decorative brand thread — the only red on the page that
 * is not a primary action.
 */
export function ThreadProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-thread will-change-transform"
    />
  );
}
