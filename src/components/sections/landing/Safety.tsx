"use client";

import { Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useState } from "react";

import { Reveal } from "@/components/motion/Reveal";
import { EASE_OUT } from "@/components/motion/motion.tokens";
import { cn } from "@/lib/utils";
import { SAFETY_ITEMS } from "./content";
import { container, outlineButton } from "./styles";
import { SectionIntro } from "./ui";

/**
 * Eligibility and safety accordion. Only the checks RedThread actually runs
 * are listed as checks; privacy behaviour is the fourth item.
 */
export function Safety() {
  const [openId, setOpenId] = useState<string | null>(SAFETY_ITEMS[0].id);
  const reduceMotion = useReducedMotion();
  const panelTransition = {
    duration: reduceMotion ? 0 : 0.22,
    ease: EASE_OUT,
  };

  return (
    <section
      id="eligibility"
      aria-labelledby="safety-heading"
      className="bg-surface"
    >
      <div
        className={cn(
          container,
          "flex flex-col items-center py-12 lg:py-24"
        )}
      >
        <Reveal className="w-full">
          <SectionIntro
            align="center"
            id="safety-heading"
            title="Quick eligibility & safety check."
            lead="What RedThread checks before it accepts a pledge — and what stays private."
          />
        </Reveal>

        <Reveal delay={0.06} className="mt-8 w-full max-w-[48rem]">
          <div className="overflow-hidden rounded-xl border border-line bg-paper">
            {SAFETY_ITEMS.map((item, index) => {
              const open = openId === item.id;
              const triggerId = `safety-trigger-${item.id}`;
              const panelId = `safety-panel-${item.id}`;

              return (
                <div
                  key={item.id}
                  className={cn(index > 0 && "border-t border-line")}
                >
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() =>
                        setOpenId((previous) =>
                          previous === item.id ? null : item.id
                        )
                      }
                      className={cn(
                        "flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-medium text-ink sm:px-6",
                        "outline-none transition-colors duration-150 hover:bg-surface motion-reduce:transition-none",
                        "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
                      )}
                    >
                      {item.title}
                      <Plus
                        aria-hidden="true"
                        strokeWidth={2}
                        className={cn(
                          "size-4 shrink-0 text-ink-muted transition-transform duration-200 motion-reduce:transition-none",
                          open && "rotate-45"
                        )}
                      />
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {open ? (
                      <motion.div
                        key="panel"
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={panelTransition}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-[15px] leading-[1.65] text-ink-muted sm:px-6">
                          {item.body}
                        </p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal
          delay={0.1}
          className="mt-6 flex flex-col items-center gap-3 text-center"
        >
          <Link href="/sign-up" className={outlineButton}>
            Join as a donor
          </Link>
          <p className="max-w-[30rem] text-xs leading-relaxed text-ink-muted text-pretty">
            General information, not medical advice. RedThread does not collect
            age, weight or medical history; the donation centre&apos;s medical
            team makes the final eligibility call. In an emergency, call 999.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
