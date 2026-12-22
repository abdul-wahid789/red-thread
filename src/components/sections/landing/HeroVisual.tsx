"use client";

import Image from "next/image";
import { motion } from "motion/react";

import bannerImage from "@/assets/images/banner.jpg";
import { cn } from "@/lib/utils";
import { HeroSampleCard } from "./HeroSampleCard";
import { useHeroVisualMotion } from "./hero.motion";

/**
 * Hero banner and dispatch card composition.
 *
 * Mobile: a framed 16:10 banner band with the live sample card straddling its
 * bottom edge. Desktop: the photograph bleeds off the right viewport edge and
 * sits behind the headline and card; one flat ink wash keeps overlaid copy
 * legible without gradients or blur.
 */
export function HeroVisual() {
  const { image, card } = useHeroVisualMotion();

  return (
    <>
      <motion.div
        {...image}
        className={cn(
          "relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-ink",
          "lg:absolute lg:inset-y-0 lg:right-[calc(50%-50vw)] lg:bottom-44 lg:aspect-auto lg:w-[54vw]",
          "lg:rounded-r-none lg:rounded-l-xl lg:border-y-0 lg:border-r-0"
        )}
      >
        <Image
          src={bannerImage}
          alt="A clinician in gloves attends to a donor's arm during a blood donation, with collection tubes and a blood bag beside the chair."
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 54vw, (min-width: 640px) 88vw, 92vw"
          className="object-cover object-[52%_45%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-ink/78"
        />
      </motion.div>

      <div className="relative z-10 mx-4 -mt-16 sm:mx-8 lg:mx-0 lg:mt-0 lg:pl-4 xl:pl-8">
        <motion.div {...card}>
          <HeroSampleCard />
        </motion.div>
      </div>
    </>
  );
}
