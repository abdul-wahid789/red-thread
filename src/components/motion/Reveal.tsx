"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { EASE_OUT, REVEAL, VIEWPORT } from "./motion.tokens";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before this block rises. Use sparingly to sequence blocks. */
  delay?: number;
  /** Rise distance in pixels. Pass 0 for a pure fade. */
  distance?: number;
};

/**
 * Thin fade + short y-translate when a block scrolls into view. Animates once
 * (VIEWPORT), uses GPU-only properties, and is reduced to an opacity fade by
 * MotionProvider when the visitor prefers reduced motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  distance = REVEAL.distance,
}: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: REVEAL.duration, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}
