"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Global Motion configuration. `reducedMotion="user"` honours the visitor's OS
 * "reduce motion" setting: transform and layout animations are skipped while
 * opacity fades remain. It renders no DOM, so server children stay server-side.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
