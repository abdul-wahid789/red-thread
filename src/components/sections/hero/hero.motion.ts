"use client";

import { useMemo, type RefObject } from "react";
import {
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type TargetAndTransition,
  type Variants,
} from "framer-motion";

/** Same ease-out curve the Navbar uses for its scroll state. */
export const HERO_EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Every reveal timing stays at or under 350ms. */
export const HERO_TIMING = {
  stagger: 0.07,
  delayChildren: 0.02,
  reveal: 0.3,
  headline: 0.32,
  livePulse: 2.4,
} as const;

export const HERO_REVEAL_OFFSET_Y = 12;
const HERO_HEADLINE_OFFSET_Y = 10;
const HERO_THREAD_OFFSET: ["start 0.92", "end 0.55"] = ["start 0.92", "end 0.55"];
const HERO_THREAD_SPRING = { stiffness: 140, damping: 32, mass: 0.5 } as const;
const HERO_THREAD_RANGE: [number, number] = [0.04, 1];

/* ---------- Above-the-fold reveal ---------- */

const revealContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: HERO_TIMING.stagger,
      delayChildren: HERO_TIMING.delayChildren,
    },
  },
};

const revealItem: Variants = {
  hidden: { opacity: 0, y: HERO_REVEAL_OFFSET_Y },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: HERO_TIMING.reveal, ease: HERO_EASE_OUT },
  },
};

/**
 * The <h1> stays opaque in every state so the LCP text paints on the first
 * frame; only its short y-translate animates.
 */
const headlineItem: Variants = {
  hidden: { opacity: 1, y: HERO_HEADLINE_OFFSET_Y },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: HERO_TIMING.headline, ease: HERO_EASE_OUT },
  },
};

const stillContainer: Variants = { hidden: {}, visible: {} };
const stillItem: Variants = { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } };

export interface HeroReveal {
  /** Owns the stagger; spread on the shell that wraps the hero slots. */
  readonly container: Variants;
  /** Pass to supporting slots (subcopy, actions, visual). */
  readonly item: Variants;
  /** Pass to the <h1> only (no opacity change; LCP-safe). */
  readonly headline: Variants;
  readonly reduceMotion: boolean;
}

export function useHeroReveal(): HeroReveal {
  const prefersReduced = useReducedMotion();
  const reduceMotion = Boolean(prefersReduced);

  return useMemo(
    () =>
      reduceMotion
        ? { container: stillContainer, item: stillItem, headline: stillItem, reduceMotion }
        : { container: revealContainer, item: revealItem, headline: headlineItem, reduceMotion },
    [reduceMotion]
  );
}

/** Opacity-only loop for the live status dot; undefined when motion is reduced. */
export function heroLivePulse(reduceMotion: boolean): TargetAndTransition | undefined {
  return reduceMotion
    ? undefined
    : {
        opacity: [1, 0.35, 1],
        transition: {
          duration: HERO_TIMING.livePulse,
          repeat: Infinity,
          ease: "easeInOut",
        },
      };
}

/* ---------- Scroll-linked brand thread (HeroVisual) ---------- */

/**
 * Draws the red thread from donor node to recipient ring as the visual
 * scrolls through the viewport. GPU-only: drives `scaleX` on an overlay.
 */
export function useHeroThreadProgress(
  target: RefObject<HTMLElement | null>
): MotionValue<number> | number {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target, offset: HERO_THREAD_OFFSET });
  const smooth = useSpring(scrollYProgress, HERO_THREAD_SPRING);
  const drawn = useTransform(smooth, [0, 1], HERO_THREAD_RANGE);

  return prefersReduced ? 1 : drawn;
}
