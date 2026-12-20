"use client";

import { motion } from "framer-motion";

import { useHeroReveal } from "./hero.motion";
import type { HeroHeadlineProps } from "./hero.types";

export function HeroHeadline({ id, lines, subcopy }: HeroHeadlineProps) {
  const { headline, item } = useHeroReveal();

  return (
    <>
      <motion.h1
        id={id}
        variants={headline}
        className="text-[clamp(2.5rem,6vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance text-ink"
      >
        {lines.map((line, index) => (
          <span key={line} className="block">
            {line}
            {index < lines.length - 1 ? " " : null}
          </span>
        ))}
      </motion.h1>
      <motion.p
        variants={item}
        className="mt-5 max-w-[35rem] text-[15px] leading-[1.65] text-pretty text-ink-muted sm:text-base"
      >
        {subcopy}
      </motion.p>
    </>
  );
}
