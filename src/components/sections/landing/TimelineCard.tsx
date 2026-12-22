"use client";

import { Check } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { SAMPLE_TIMELINE } from "./content";
import { outlineButton } from "./styles";
import { StatusPill } from "./ui";

const LAST_STEP = SAMPLE_TIMELINE.steps.length - 1;

/**
 * Sample donor profile and request timeline. "Next step" walks the request
 * through posted → pledged → done, then restarts. All data is synthetic.
 */
export function TimelineCard() {
  const [activeIndex, setActiveIndex] = useState(1);
  const atEnd = activeIndex === LAST_STEP;

  return (
    <div className="rounded-xl border border-line bg-paper p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
        <div>
          <p className="font-mono text-xs font-medium text-ink-muted tabular-nums">
            Donor profile · {SAMPLE_TIMELINE.donor.id}
          </p>
          <p className="mt-1.5 text-[17px] leading-snug font-semibold tracking-[-0.02em] text-ink">
            {SAMPLE_TIMELINE.donor.name}{" "}
            <span className="font-mono font-medium text-ink-muted">
              {SAMPLE_TIMELINE.donor.bloodGroup}
            </span>
          </p>
        </div>
        <StatusPill>{SAMPLE_TIMELINE.donor.status}</StatusPill>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="font-mono text-xs font-medium text-ink-muted tabular-nums">
          Request timeline · {SAMPLE_TIMELINE.requestId}
        </p>
        <button
          type="button"
          onClick={() =>
            setActiveIndex((previous) =>
              previous === LAST_STEP ? 0 : previous + 1
            )
          }
          className={cn(outlineButton, "h-9 px-3.5 text-xs")}
        >
          {atEnd ? "Restart sample" : "Next step"}
        </button>
      </div>

      <ol className="mt-3 flex flex-col gap-2.5" aria-live="polite">
        {SAMPLE_TIMELINE.steps.map((step, index) => {
          const state =
            index < activeIndex
              ? "done"
              : index === activeIndex
                ? "current"
                : "upcoming";

          return (
            <li
              key={step.label}
              aria-current={state === "current" ? "step" : undefined}
              className={cn(
                "flex items-center justify-between gap-3 rounded-md border px-3.5 py-3",
                "transition-colors duration-200 motion-reduce:transition-none",
                state === "current"
                  ? "border-ink bg-paper"
                  : "border-line bg-surface"
              )}
            >
              <span className="flex min-w-0 items-center gap-3">
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex size-5 shrink-0 items-center justify-center rounded-full",
                    state === "done" && "bg-ink text-white",
                    state === "current" && "border-[1.5px] border-ink bg-paper",
                    state === "upcoming" &&
                      "border border-ink-muted/40 bg-paper"
                  )}
                >
                  {state === "done" ? (
                    <Check className="size-3" strokeWidth={2.5} />
                  ) : state === "current" ? (
                    <span className="size-2 rounded-full bg-ink" />
                  ) : null}
                </span>
                <span
                  className={cn(
                    "text-sm leading-snug",
                    state === "upcoming"
                      ? "text-ink-muted"
                      : state === "current"
                        ? "font-medium text-ink"
                        : "text-ink"
                  )}
                >
                  {step.label}
                </span>
              </span>
              <span
                className={cn(
                  "shrink-0 font-mono text-xs tabular-nums",
                  state === "current" ? "text-ink" : "text-ink-muted"
                )}
              >
                {state === "upcoming" ? "Pending" : step.time}
              </span>
            </li>
          );
        })}
      </ol>

      <p className="mt-4 text-xs leading-relaxed text-ink-muted">
        {SAMPLE_TIMELINE.note}
      </p>
    </div>
  );
}
