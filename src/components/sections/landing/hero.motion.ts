"use client";

import { useReducedMotion } from "motion/react";

import { DURATION, EASE_OUT } from "@/components/motion/motion.tokens";

/** Card rise distance in pixels; matches the page's reveal rhythm. */
export const HERO_VISUAL_OFFSET_Y = 14;

/**
 * Hero visual entrance: the banner settles in place (transform only, so the
 * LCP image paints immediately) and the dispatch card rises into its overlap.
 * Reduced motion snaps both straight to rest; no opacity loops, no overshoot.
 */
export function useHeroVisualMotion() {
  const reduceMotion = Boolean(useReducedMotion());
  const duration = reduceMotion ? 0 : DURATION.base;

  return {
    image: {
      initial: { scale: 1.025 },
      animate: { scale: 1 },
      transition: { duration, ease: EASE_OUT },
    },
    card: {
      initial: { opacity: 0, y: HERO_VISUAL_OFFSET_Y },
      animate: { opacity: 1, y: 0 },
      transition: {
        duration,
        ease: EASE_OUT,
        delay: reduceMotion ? 0 : 0.08,
      },
    },
  };
}
