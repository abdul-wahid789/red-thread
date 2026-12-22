"use client";

import { Check, RotateCcw, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

import { EASE_OUT } from "@/components/motion/motion.tokens";
import { cn } from "@/lib/utils";
import { VOLUNTEER_DEMO } from "./content";
import { container, inkButton, outlineButton } from "./styles";
import { SampleTag, SectionIntro, StatusPill } from "./ui";

type Mode = "idle" | "done" | "cancel";
type Feedback = "done" | "cancel" | null;

const panelMotion = {
  initial: { opacity: 0, height: 0 },
  animate: { opacity: 1, height: "auto" },
  exit: { opacity: 0, height: 0 },
} as const;

/**
 * Sample volunteer desk: walk an in-progress donation to done or canceled.
 * Those are the two status changes a volunteer can make once a donor has
 * pledged. The request and outcome are clearly labelled sample data.
 */
export function VolunteerDispatch() {
  const [mode, setMode] = useState<Mode>("idle");
  const [feedback, setFeedback] = useState<Feedback>(null);
  const reduceMotion = useReducedMotion();
  const transition = { duration: reduceMotion ? 0 : 0.2, ease: EASE_OUT };

  const confirm = (next: Exclude<Feedback, null>) => {
    setMode("idle");
    setFeedback(next);
  };

  const openPanel = (next: Exclude<Mode, "idle">) => {
    setFeedback(null);
    setMode((previous) => (previous === next ? "idle" : next));
  };

  const active = mode === "idle" ? null : VOLUNTEER_DEMO[mode];

  return (
    <section
      aria-labelledby="dispatch-heading"
      className="border-y border-line bg-paper"
    >
      <div
        className={cn(
          container,
          "grid grid-cols-1 gap-10 py-12 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-24"
        )}
      >
        <div className="order-2 min-w-0 lg:order-1 lg:col-span-6">
          <div className="flex flex-col gap-4 rounded-xl border border-line bg-surface p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <div className="flex flex-wrap items-center gap-2">
                <StatusPill tone="ink">
                  {VOLUNTEER_DEMO.bloodGroup} · {VOLUNTEER_DEMO.status}
                </StatusPill>
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {VOLUNTEER_DEMO.units}
                </span>
              </div>
              <span className="text-xs font-medium text-ink-muted">
                {VOLUNTEER_DEMO.hospital}
              </span>
            </div>

            <div>
              <p className="text-[17px] leading-snug font-semibold tracking-[-0.02em] text-ink">
                {VOLUNTEER_DEMO.title}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {VOLUNTEER_DEMO.detail}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => openPanel("done")}
                aria-expanded={mode === "done"}
                aria-controls="dispatch-panel"
                className={inkButton}
              >
                <Check aria-hidden="true" className="size-4" />
                {VOLUNTEER_DEMO.done.label}
              </button>
              <button
                type="button"
                onClick={() => openPanel("cancel")}
                aria-expanded={mode === "cancel"}
                aria-controls="dispatch-panel"
                className={outlineButton}
              >
                <X aria-hidden="true" className="size-4" />
                {VOLUNTEER_DEMO.cancel.label}
              </button>
            </div>

            <div id="dispatch-panel" aria-live="polite">
              <AnimatePresence initial={false} mode="wait">
                {active ? (
                  <motion.div
                    key={mode}
                    {...panelMotion}
                    transition={transition}
                    className="overflow-hidden"
                  >
                    <div className="rounded-md border border-line bg-paper p-3.5">
                      <p className="text-sm font-medium text-ink">
                        {active.prompt}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                        {active.hint}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            confirm(mode === "done" ? "done" : "cancel")
                          }
                          className={cn(inkButton, "h-9 px-3.5 text-xs")}
                        >
                          {active.confirm}
                        </button>
                        <button
                          type="button"
                          onClick={() => setMode("idle")}
                          className={cn(outlineButton, "h-9 px-3.5 text-xs")}
                        >
                          Keep in progress
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ) : feedback ? (
                  <motion.div
                    key="feedback"
                    {...panelMotion}
                    transition={transition}
                    className="overflow-hidden"
                  >
                    <div className="flex items-center justify-between gap-3 rounded-md border border-line bg-paper p-3.5">
                      <p className="text-xs leading-relaxed text-ink">
                        {feedback === "done"
                          ? VOLUNTEER_DEMO.feedbackDone
                          : VOLUNTEER_DEMO.feedbackCancel}
                      </p>
                      <button
                        type="button"
                        onClick={() => setFeedback(null)}
                        className={cn(outlineButton, "h-9 shrink-0 px-3 text-xs")}
                      >
                        <RotateCcw aria-hidden="true" className="size-3.5" />
                        Reset sample
                      </button>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <SampleTag className="self-start">
              Sample volunteer view · not a real match
            </SampleTag>
          </div>
        </div>

        <div className="order-1 min-w-0 lg:order-2 lg:col-span-6">
          <SectionIntro
            id="dispatch-heading"
            title="Built for volunteers who keep the line moving."
            lead="Volunteers can post requests and help manage every request in motion — editing or removing pending ones, and moving an in-progress donation to done or canceled."
          />
          <div className="mt-6 flex flex-col items-start gap-3">
            <Link href="/sign-in" className={outlineButton}>
              Sign in
            </Link>
            <p className="max-w-[26rem] text-[13px] leading-relaxed text-ink-muted text-pretty">
              Volunteer access is promoted by an admin after you create an
              account.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
