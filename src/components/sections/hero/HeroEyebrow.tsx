"use client";

import { motion } from "framer-motion";

import { heroLivePulse, useHeroReveal } from "./hero.motion";
import type { HeroEyebrowProps } from "./hero.types";

/**
 * Status strip for the request preview: context tag on the left, live
 * urgency cue on the right. Deliberately not a kicker above the <h1>.
 */
export function HeroEyebrow({ label, status, live = false }: HeroEyebrowProps) {
  const { reduceMotion } = useHeroReveal();

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
      <span className="inline-flex h-6 items-center rounded-[4px] border border-line px-2 text-xs leading-none font-medium text-ink-muted">
        {label}
      </span>
      <span className="inline-flex items-center gap-2 text-xs leading-none font-medium text-ink">
        <span aria-hidden="true" className="inline-flex size-2 items-center justify-center">
          <motion.span
            className="size-2 rounded-full bg-ink"
            animate={live ? heroLivePulse(reduceMotion) : undefined}
          />
        </span>
        {status}
      </span>
    </div>
  );
}
