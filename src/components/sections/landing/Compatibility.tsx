"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";
import { BLOOD_GROUPS, COMPATIBLE_DONORS, type BloodGroup } from "./content";

/**
 * Recipient → compatible donors picker. Native radio inputs give arrow-key
 * navigation and a real fieldset/legend; the red thread marks the link between
 * the recipient chip and the donor chips.
 */
export function Compatibility() {
  const [recipient, setRecipient] = useState<BloodGroup>("B-");
  const donors = COMPATIBLE_DONORS[recipient];

  return (
    <div className="mt-8">
      <fieldset>
        <legend className="text-xs font-medium text-ink-muted">
          I need blood for
        </legend>
        <div className="mt-3 grid grid-cols-8 gap-1.5 sm:gap-2">
          {BLOOD_GROUPS.map((group) => (
            <label key={group} className="relative">
              <input
                type="radio"
                name="recipient-blood-group"
                value={group}
                checked={recipient === group}
                onChange={() => setRecipient(group)}
                className="peer sr-only"
              />
              <span
                className={cn(
                  "inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-md border px-1 sm:h-10",
                  "font-mono text-[15px] font-medium tracking-[-0.01em] select-none",
                  "border-line bg-transparent text-ink-muted hover:border-ink/30 hover:text-ink",
                  "transition-colors duration-150 motion-reduce:transition-none",
                  "peer-checked:border-ink peer-checked:bg-paper peer-checked:text-ink",
                  "peer-focus-visible:ring-2 peer-focus-visible:ring-ink peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-surface"
                )}
              >
                {group}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-7 border-t border-line pt-5" aria-live="polite">
        <p className="text-xs font-medium text-ink-muted">
          Can receive whole blood from
        </p>
        <div className="mt-3 flex items-center gap-3">
          <span className="inline-flex h-10 min-w-[3.5rem] shrink-0 items-center justify-center rounded-md border border-ink bg-paper px-3.5 font-mono text-[15px] font-medium tracking-[-0.01em] text-ink">
            {recipient}
          </span>
          <span aria-hidden="true" className="relative h-2 min-w-6 flex-1">
            <span className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-thread" />
            <span className="absolute top-1/2 right-0 size-2 -translate-y-1/2 rounded-full bg-thread" />
          </span>
          <ul className="flex flex-wrap justify-end gap-2">
            {donors.map((donor) => (
              <li
                key={donor}
                className="inline-flex h-10 min-w-[3.25rem] items-center justify-center rounded-md border border-line bg-paper px-3 font-mono text-[15px] font-medium tracking-[-0.01em] text-ink"
              >
                {donor}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-[13px] leading-relaxed text-ink-muted">
          Standard ABO and Rh compatibility for whole blood. The donation
          centre&apos;s medical team makes the final call.
        </p>
      </div>
    </div>
  );
}
