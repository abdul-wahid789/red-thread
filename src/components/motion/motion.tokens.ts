import type { Transition, Variants } from "motion/react";

/**
 * Single source of truth for RedThread's motion language.
 *
 * The rules come from DESIGN.md: quiet, short, ease-out entrances and a single
 * scroll indicator. No bounce, no overshoot, no infinite loops. Every value is
 * in seconds / pixels / cubic-bezier form so primitives stay declarative and
 * every section moves at the same tempo.
 */

/** Matches DESIGN.md's entrance curve: cubic-bezier(0.22, 1, 0.36, 1). */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Duration scale, in seconds. Kept under 350ms except the hero tube draw. */
export const DURATION = {
  /** Hover / colour companions, drawer rows. */
  fast: 0.2,
  /** Section reveals and stagger items. */
  base: 0.3,
  /** The one-time hero tube draw (owned by globals.css). */
  draw: 0.55,
} as const;

/** Fade + short rise used by section reveals. */
export const REVEAL = {
  /** Short y-translate distance, in pixels. */
  distance: 14,
  duration: DURATION.base,
} as const;

/** Stagger rhythm for grids, steps, and list rows. */
export const STAGGER = {
  /** Seconds between each child. */
  each: 0.06,
  /** Seconds before the first child enters. */
  delayChildren: 0.04,
} as const;

/** Spring configs. Only the nav indicator spring and the CTA press spring exist. */
export const SPRINGS = {
  /** Shared-layout active nav thread (DESIGN.md: 480 / 38 / 0.7). */
  indicator: { type: "spring", stiffness: 480, damping: 38, mass: 0.7 },
  /** Primary CTA hover lift / press-in. Critically damped — no overshoot. */
  press: { type: "spring", stiffness: 520, damping: 34, mass: 0.6 },
} as const satisfies Record<string, Transition>;

/** Default reveal transition. */
export const REVEAL_TRANSITION: Transition = {
  duration: REVEAL.duration,
  ease: EASE_OUT,
};

/** Viewport settings shared by every scroll-triggered primitive. */
export const VIEWPORT = { once: true, amount: "some" } as const;

/** Hidden → visible pair inherited by StaggerItem children. */
export const REVEAL_ITEM_VARIANTS: Variants = {
  hidden: { opacity: 0, y: REVEAL.distance },
  visible: { opacity: 1, y: 0, transition: REVEAL_TRANSITION },
};

/** Parent variants that cascade visibility through StaggerItem children. */
export function staggerContainer(
  stagger: number = STAGGER.each,
  delay: number = STAGGER.delayChildren
): Variants {
  return {
    hidden: {},
    visible: {
      transition: { staggerChildren: stagger, delayChildren: delay },
    },
  };
}
