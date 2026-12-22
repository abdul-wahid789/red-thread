"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
  clarityPoints,
  donorProfile,
  timelineSteps,
} from "./clear-process.data";

export function ClearProcessSection() {
  const [activeStep, setActiveStep] = useState(1);

  const advanceStep = () => {
    setActiveStep((step) => (step === timelineSteps.length ? 1 : step + 1));
  };

  return (
    <section className="border-b border-line bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 py-14 sm:px-6 lg:grid-cols-12 lg:px-8">
        <Reveal className="flex flex-col gap-5 lg:col-span-6">
          <h2 className="text-2xl leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
            Clarity when minutes matter.
          </h2>
          <p className="text-sm leading-[1.6] text-pretty text-ink-muted">
            Whether you are giving blood or requesting units for a loved one,
            you always know where things stand:
          </p>
          <ul className="flex flex-col gap-3.5">
            {clarityPoints.map((point) => (
              <li key={point.title} className="flex items-start gap-3">
                <CheckCircle2
                  className="mt-0.5 size-4 shrink-0 text-thread"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <p className="text-sm leading-[1.6] text-ink-muted">
                  <strong className="font-medium text-ink">
                    {point.title}
                  </strong>{" "}
                  {point.description}
                </p>
              </li>
            ))}
          </ul>
          <div className="pt-2">
            <Link
              href="/dashboard"
              className={buttonVariants({ size: "lg" })}
            >
              Open Donor Dashboard
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-6">
          <Card className="gap-5 rounded-lg border-line bg-paper p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <div className="flex flex-col gap-1">
                <p className="text-xs leading-[1.4] font-medium text-balance text-ink-muted">
                  {donorProfile.label}
                </p>
                <p className="text-[17px] leading-[1.3] font-semibold tracking-[-0.02em] text-ink">
                  {donorProfile.name}
                </p>
              </div>
              <Badge variant="warning" className="shrink-0 self-start">
                {donorProfile.eligibility}
              </Badge>
            </div>

            <Separator />

            <div className="flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                <p className="text-xs leading-[1.4] font-medium tracking-wider text-ink-muted uppercase">
                  {donorProfile.requestId}
                </p>
                <button
                  type="button"
                  onClick={advanceStep}
                  className="shrink-0 rounded-[4px] text-xs leading-[1.4] font-medium whitespace-nowrap text-thread underline underline-offset-4 transition-colors duration-150 hover:text-thread-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-thread focus-visible:ring-offset-2"
                >
                  Simulate Next Step
                </button>
              </div>

              <ol className="flex flex-col gap-3" aria-live="polite">
                {timelineSteps.map((step, index) => {
                  const stepNumber = index + 1;
                  const isActive = stepNumber === activeStep;
                  const isDone = stepNumber < activeStep;
                  const isFinalActive =
                    isActive && stepNumber === timelineSteps.length;

                  return (
                    <li
                      key={step.label}
                      aria-current={isActive ? "step" : undefined}
                      className={cn(
                        "flex items-center justify-between gap-3 rounded-md border p-3",
                        isActive && "border-thread bg-thread-soft",
                        isDone && "border-line bg-surface",
                        !isActive && !isDone && "border-line bg-paper"
                      )}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={cn(
                            "size-2.5 shrink-0 rounded-full",
                            isActive && "bg-thread",
                            isDone && "bg-success",
                            !isActive &&
                              !isDone &&
                              "border border-ink-muted"
                          )}
                          aria-hidden="true"
                        />
                        <span
                          className={cn(
                            "text-sm leading-[1.4] font-medium tracking-[-0.005em]",
                            isActive && "text-thread-ink",
                            isDone && "text-ink",
                            !isActive && !isDone && "text-ink-muted"
                          )}
                        >
                          {step.label}
                        </span>
                      </div>
                      <span
                        className={cn(
                          "shrink-0 font-mono text-xs leading-[1.4] font-medium tabular-nums",
                          isActive && "text-thread-ink",
                          !isActive && "text-ink-muted"
                        )}
                      >
                        {isFinalActive ? "02:34 AM" : step.time}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
