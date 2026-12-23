"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";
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

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveStep((step) =>
        step === timelineSteps.length ? 1 : step + 1
      );
    }, 2000);

    return () => window.clearInterval(timer);
  }, []);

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
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-xs leading-[1.4] font-medium text-balance text-ink-muted">
                    {donorProfile.label}
                  </p>
                  <Badge
                    variant="outline"
                    className="h-4.5 rounded-[4px] border-line bg-surface px-1.5 text-[10px] font-semibold tracking-wider text-ink-muted uppercase"
                  >
                    Demo
                  </Badge>
                </div>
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
                <span className="inline-flex items-center gap-1.5 text-xs leading-[1.4] font-medium text-ink-muted">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-thread opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-thread" />
                  </span>
                  Auto-simulating
                </span>
              </div>

              <ol className="flex flex-col gap-3" aria-live="polite">
                {timelineSteps.map((step, index) => {
                  const stepNumber = index + 1;
                  const isActive = stepNumber === activeStep;
                  const isDone = stepNumber < activeStep;
                  const isFinalActive =
                    isActive && stepNumber === timelineSteps.length;

                  return (
                    <motion.li
                      key={step.label}
                      aria-current={isActive ? "step" : undefined}
                      animate={{
                        scale: isActive ? 1.015 : 1,
                        opacity: isActive || isDone ? 1 : 0.72,
                      }}
                      transition={{
                        duration: 0.3,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={cn(
                        "relative flex items-center justify-between gap-3 rounded-md border p-3 transition-colors duration-300",
                        isActive && "border-thread bg-thread-soft shadow-xs",
                        isDone && "border-line bg-surface",
                        !isActive && !isDone && "border-line bg-paper"
                      )}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <motion.span
                          animate={{ scale: isActive ? 1.25 : 1 }}
                          transition={{ duration: 0.25 }}
                          className={cn(
                            "size-2.5 shrink-0 rounded-full transition-colors duration-300",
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
                            "text-sm leading-[1.4] font-medium tracking-[-0.005em] transition-colors duration-300",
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
                          "shrink-0 font-mono text-xs leading-[1.4] font-medium tabular-nums transition-colors duration-300",
                          isActive && "text-thread-ink",
                          !isActive && "text-ink-muted"
                        )}
                      >
                        {isFinalActive ? "02:34 AM" : step.time}
                      </span>
                    </motion.li>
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
