"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useAnimationControls, useReducedMotion } from "motion/react";

import { EASE_OUT } from "./motion.tokens";

const SHAKE_X = [0, -6, 6, -4, 4, 0];
const SHAKE_DURATION = 0.26;

type FieldShakeProps = {
  children: ReactNode;
  /** Any truthy value that changes when a new validation error should shake. */
  shakeKey?: string | number | null;
  className?: string;
};

/**
 * Subtle horizontal nudge for an invalid field. Transform-only (GPU); skipped
 * when the visitor prefers reduced motion.
 */
export function FieldShake({ children, shakeKey, className }: FieldShakeProps) {
  const controls = useAnimationControls();
  const reduceMotion = useReducedMotion();
  const lastKey = useRef<string | number | null>(null);

  useEffect(() => {
    if (!shakeKey) {
      lastKey.current = null;
      return;
    }
    if (lastKey.current === shakeKey) return;
    lastKey.current = shakeKey;
    if (reduceMotion) return;

    void controls.start({
      x: SHAKE_X,
      transition: { duration: SHAKE_DURATION, ease: EASE_OUT },
    });
  }, [controls, reduceMotion, shakeKey]);

  return (
    <motion.div animate={controls} className={className}>
      {children}
    </motion.div>
  );
}
