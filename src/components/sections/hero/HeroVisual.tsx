"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { HeroEyebrow } from "./HeroEyebrow";
import { useHeroReveal, useHeroThreadProgress } from "./hero.motion";
import type { HeroVisualProps } from "./hero.types";

const band = "border-t border-line px-5 py-4 sm:px-6";
const microLabel = "text-xs leading-none font-medium text-ink-muted";
const monoValue = "font-mono font-medium tabular-nums text-ink";

/**
 * Swappable editorial data slot: an authored request slip that shows the
 * matching mechanism (blood group, compatibility, cooldown, lifecycle) and
 * carries the hero's single scroll-linked cue — the brand thread drawing
 * from the donor node to the recipient ring (scaleX only).
 */
export function HeroVisual({ content }: HeroVisualProps) {
  const { item } = useHeroReveal();
  const figureRef = useRef<HTMLElement>(null);
  const threadScaleX = useHeroThreadProgress(figureRef);

  const {
    eyebrow,
    bloodGroup,
    recipient,
    compatibility,
    lifecycle,
    thread,
    labels,
    caption,
  } = content;

  return (
    <motion.figure
      ref={figureRef}
      variants={item}
      aria-label={labels.figure}
      className="mx-auto w-full max-w-[30rem] lg:mx-0 lg:max-w-none"
    >
      <div className="overflow-hidden rounded-xl border border-line bg-paper">
        <div className="px-5 py-3.5 sm:px-6">
          <HeroEyebrow {...eyebrow} />
        </div>

        <div className={cn(band, "flex items-start gap-5 sm:gap-7")}>
          <div className="shrink-0">
            <p className={microLabel}>{labels.bloodGroup}</p>
            <p
              className={cn(
                monoValue,
                "mt-2 text-[56px] leading-[0.9] tracking-[-0.03em] sm:text-[64px]"
              )}
            >
              {bloodGroup}
            </p>
          </div>
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="text-[17px] leading-snug font-semibold tracking-[-0.02em] text-ink">
              {recipient.name}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink-muted">
              {recipient.hospital}
              <br />
              {recipient.upazila}, {recipient.district}
            </p>
            <p className={cn(monoValue, "mt-2.5 text-sm leading-none")}>
              {recipient.dateLabel} · {recipient.timeLabel}
            </p>
          </div>
        </div>

        <div className={band}>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <p className={microLabel}>{compatibility.label}</p>
            <ul className="flex items-center gap-1.5" aria-label={compatibility.label}>
              {compatibility.groups.map((group) => (
                <li
                  key={group}
                  className={cn(
                    monoValue,
                    "inline-flex h-7 min-w-9 items-center justify-center rounded-[4px] border border-line bg-surface px-2 text-sm leading-none"
                  )}
                >
                  {group}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-ink-muted">{compatibility.rule}</p>
        </div>

        <div className={band}>
          <p className={microLabel}>{lifecycle.label}</p>
          <ol className="mt-3 flex items-center gap-2">
            {lifecycle.steps.map((step, index) => {
              const current = step === lifecycle.current;
              return (
                <li
                  key={step}
                  className="flex min-w-0 flex-1 items-center gap-2 last:flex-none"
                >
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 text-xs leading-none font-medium whitespace-nowrap",
                      current ? "text-ink" : "text-ink-muted"
                    )}
                  >
                    {current ? (
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-ink" />
                    ) : null}
                    {step}
                    {current ? <span className="sr-only"> (current)</span> : null}
                  </span>
                  {index < lifecycle.steps.length - 1 ? (
                    <span aria-hidden="true" className="h-px min-w-2 flex-1 bg-line" />
                  ) : null}
                </li>
              );
            })}
          </ol>
        </div>

        <div className={cn(band, "pb-4")}>
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-ink" />
            <span aria-hidden="true" className="relative h-px flex-1 bg-line">
              <motion.span
                style={{ scaleX: threadScaleX }}
                className="absolute inset-0 origin-left bg-thread"
              />
            </span>
            <span
              aria-hidden="true"
              className="size-2.5 shrink-0 rounded-full border-2 border-ink bg-paper"
            />
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className={microLabel}>{thread.fromLabel}</span>
            <span className={microLabel}>{thread.toLabel}</span>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-right text-xs leading-none font-medium text-ink-muted">
        {caption}
      </figcaption>
    </motion.figure>
  );
}
