"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { EligibilityCheckModal } from "./EligibilityCheckModal";
import { eligibilityItems } from "./eligibility.data";

export function EligibilitySection() {
  const [checkerOpen, setCheckerOpen] = useState(false);
  const defaultOpen = eligibilityItems
    .filter((item) => item.defaultOpen)
    .map((item) => item.id);

  return (
    <section id="eligibility" className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-3xl flex-col gap-6 px-5 py-14 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-center gap-2 text-center">
          <div className="inline-flex items-center gap-2 text-thread">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 2.5C12 2.5 5.5 10.2 5.5 14.5C5.5 18.09 8.41 21 12 21C15.59 21 18.5 18.09 18.5 14.5C18.5 10.2 12 2.5 12 2.5Z"
                stroke="currentColor"
                strokeWidth="1.75"
              />
              <path
                d="M9.5 14.5L11.2 16.2L14.8 12.6"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-xs leading-[1.4] font-medium tracking-wider uppercase">
              Donor Safety
            </span>
          </div>
          <h2 className="text-2xl leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
            Quick eligibility &amp; safety check.
          </h2>
          <p className="text-sm leading-[1.6] text-ink-muted">
            Review baseline donation criteria before logging your availability:
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <Accordion multiple defaultValue={defaultOpen}>
            {eligibilityItems.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>
                  <span>{item.title}</span>
                  <span
                    className={cn(
                      "relative inline-flex size-4 shrink-0 items-center justify-center",
                      item.highlightIcon ? "text-thread" : "text-ink-muted"
                    )}
                    aria-hidden="true"
                  >
                    <Plus
                      className="size-4 group-data-[panel-open]:hidden"
                      strokeWidth={1.75}
                    />
                    <Minus
                      className="hidden size-4 group-data-[panel-open]:block"
                      strokeWidth={1.75}
                    />
                  </span>
                </AccordionTrigger>
                <AccordionPanel>{item.content}</AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>

        <Reveal delay={0.1} className="flex justify-center pt-2">
          <Button
            type="button"
            size="lg"
            onClick={() => setCheckerOpen(true)}
          >
            Check My Eligibility
          </Button>
        </Reveal>
      </div>

      <EligibilityCheckModal
        open={checkerOpen}
        onClose={() => setCheckerOpen(false)}
      />
    </section>
  );
}
