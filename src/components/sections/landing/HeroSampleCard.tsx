"use client";

import { ArrowRight, RotateCcw } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

import { EASE_OUT } from "@/components/motion/motion.tokens";
import { cn } from "@/lib/utils";
import { HERO_SAMPLE } from "./content";
import { inkButton, outlineButton } from "./styles";
import { StatusPill } from "./ui";

/**
 * The hero's working sample: a request waiting for a match. Pressing the
 * button moves it to "volunteer accepted" so the core rule — one request,
 * one accountable donor — is shown rather than described. Sample data only.
 */
export function HeroSampleCard() {
  const [matched, setMatched] = useState(false);
  const transition = { duration: 0.2, ease: EASE_OUT };

  return (
    <div className="rounded-xl border border-line bg-paper p-5 text-ink sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs font-medium text-ink-muted tabular-nums">
          Request {HERO_SAMPLE.requestId}
        </p>
        <StatusPill tone="ink">{HERO_SAMPLE.urgency}</StatusPill>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <span className="font-mono text-[44px] leading-none font-medium tracking-[-0.04em] text-ink">
          {HERO_SAMPLE.bloodGroup}
        </span>
        <div className="min-w-0">
          <p className="text-[15px] leading-snug font-medium text-ink">
            {HERO_SAMPLE.hospital}
          </p>
          <p className="mt-1 text-sm text-ink-muted">{HERO_SAMPLE.needed}</p>
        </div>
      </div>

      <div
        aria-live="polite"
        className="mt-5 flex min-h-5 items-center gap-2"
      >
        <span
          aria-hidden="true"
          className={cn(
            "size-1.5 shrink-0 rounded-full",
            matched
              ? "bg-ink"
              : "border border-ink-muted/60 bg-transparent"
          )}
        />
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={matched ? "matched" : "awaiting"}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={transition}
            className="text-sm font-medium text-ink"
          >
            {matched ? HERO_SAMPLE.matched : HERO_SAMPLE.awaiting}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="mt-5 flex items-center gap-3 border-t border-line pt-4">
        <span
          aria-hidden="true"
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface font-mono text-xs font-medium text-ink"
        >
          {HERO_SAMPLE.donorInitials}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-ink">
            {HERO_SAMPLE.donor}
          </p>
          <p className="text-xs text-ink-muted">Sample donor</p>
        </div>
      </div>

      <div className="mt-5">
        {matched ? (
          <button
            type="button"
            onClick={() => setMatched(false)}
            className={cn(outlineButton, "w-full")}
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            {HERO_SAMPLE.reset}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setMatched(true)}
            className={cn(inkButton, "w-full")}
          >
            {HERO_SAMPLE.action}
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
        )}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-ink-muted">
        {HERO_SAMPLE.note}
      </p>
    </div>
  );
}
