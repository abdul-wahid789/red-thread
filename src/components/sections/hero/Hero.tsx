"use client";

import { motion } from "framer-motion";

import { HERO_CONTENT, resolveHeroActions } from "./hero.content";
import { useHeroReveal } from "./hero.motion";
import { HeroActions } from "./HeroActions";
import { HeroHeadline } from "./HeroHeadline";
import { HeroVisual } from "./HeroVisual";
import type { HeroProps } from "./hero.types";

const HEADING_ID = "hero-heading";

/**
 * Thin composition shell. The container mirrors Navbar's inner row
 * (`max-w-[75rem]`, `px-5 sm:px-6 lg:px-8`), and the min-height subtracts the
 * Navbar's 72px resting height so the first screen lands exactly under it.
 */
export function Hero({ user = null, content = HERO_CONTENT }: HeroProps) {
  const { container } = useHeroReveal();
  const actions = resolveHeroActions(content.actions, Boolean(user));

  return (
    <section aria-labelledby={HEADING_ID} className="bg-surface">
      <div className="mx-auto w-full max-w-[75rem] px-5 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
          className="grid grid-cols-1 items-center gap-10 py-12 sm:py-16 lg:min-h-[calc(100svh_-_72px)] lg:grid-cols-12 lg:gap-10 lg:py-16 xl:gap-14"
        >
          <div className="lg:col-span-7 lg:pr-4 xl:pr-8">
            <HeroHeadline id={HEADING_ID} {...content.headline} />
            <HeroActions {...actions} />
          </div>
          <div className="lg:col-span-5">
            <HeroVisual content={content.visual} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
