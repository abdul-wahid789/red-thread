"use client";

import { motion } from "motion/react";
import { useState } from "react";

import { EASE_OUT } from "@/components/motion/motion.tokens";
import { cn } from "@/lib/utils";
import { BLOOD_DEMAND, type BloodGroup } from "./content";
import { container, focusRingInk } from "./styles";
import { ArrowLink, SampleTag, SectionIntro } from "./ui";

/**
 * Blood-group demand strip. Counts are authored sample data and labelled as
 * such; selecting a group previews its top request. Live counts will come from
 * the public pending-request board.
 */
export function Demand() {
  const [selectedGroup, setSelectedGroup] = useState<BloodGroup>("O-");
  const selected =
    BLOOD_DEMAND.find((item) => item.group === selectedGroup) ??
    BLOOD_DEMAND[0];

  return (
    <section id="demand" aria-labelledby="demand-heading" className="bg-surface">
      <div className={cn(container, "flex flex-col gap-8 py-12 lg:py-24")}>
        <SectionIntro
          id="demand-heading"
          title="Regional blood demand."
          lead="An illustrative snapshot of demand by blood group. Pick a group to preview a sample request; the real public board lists pending requests only."
          meta={<SampleTag>Sample board · not live</SampleTag>}
          action={
            <ArrowLink href="/blood-requests">View pending requests</ArrowLink>
          }
        />

        <div
          role="group"
          aria-label="Blood groups"
          className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8"
        >
          {BLOOD_DEMAND.map((item) => {
            const isSelected = item.group === selectedGroup;
            return (
              <button
                key={item.group}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedGroup(item.group)}
                className={cn(
                  "flex flex-col items-start gap-2 rounded-md border p-3.5 text-left",
                  "transition-colors duration-150 motion-reduce:transition-none",
                  focusRingInk,
                  isSelected
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-paper text-ink hover:border-ink/30 hover:bg-ink/[0.02]"
                )}
              >
                <span className="flex w-full items-center justify-between gap-2">
                  <span className="font-mono text-[17px] leading-none font-medium">
                    {item.group}
                  </span>
                  <span
                    className={cn(
                      "text-xs",
                      isSelected
                        ? item.urgent
                          ? "font-medium text-white"
                          : "text-white/65"
                        : item.urgent
                          ? "font-medium text-ink"
                          : "text-ink-muted"
                    )}
                  >
                    {item.urgent ? "Urgent" : "Stable"}
                  </span>
                </span>
                <span
                  className={cn(
                    "font-mono text-xs tabular-nums",
                    isSelected ? "text-white/70" : "text-ink-muted"
                  )}
                >
                  {item.open} open
                </span>
              </button>
            );
          })}
        </div>

        <div
          aria-live="polite"
          className="flex flex-col gap-3 rounded-xl border border-line bg-paper p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex h-8 shrink-0 items-center rounded-[4px] border border-ink bg-paper px-2.5 font-mono text-sm font-medium text-ink">
              {selected.group}
            </span>
            <motion.p
              key={selected.group}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.16, ease: EASE_OUT }}
              className="text-sm leading-relaxed text-ink-muted"
            >
              <strong className="font-medium text-ink tabular-nums">
                {selected.open} open requests
              </strong>{" "}
              · Sample priority: {selected.priority}.
            </motion.p>
          </div>
          <span className="shrink-0 text-xs text-ink-muted">
            Counts are illustrative
          </span>
        </div>
      </div>
    </section>
  );
}
