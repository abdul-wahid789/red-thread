"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { SPRINGS } from "./motion.tokens";

type PressFeedbackProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Restrained hover lift + press-in for primary CTAs. Wrap a Link or button;
 * the wrapper is transform-only (GPU), never overshoots, and MotionProvider
 * drops the transform when the visitor prefers reduced motion.
 */
export function PressFeedback({ children, className }: PressFeedbackProps) {
  return (
    <motion.div
      className={cn("inline-flex", className)}
      whileHover={{ y: -1 }}
      whileTap={{ y: 0, scale: 0.98 }}
      transition={SPRINGS.press}
    >
      {children}
    </motion.div>
  );
}
