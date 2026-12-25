import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { howItWorksSteps } from "./how-it-works.data";

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="border-b border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
              From request to bedside in three clear steps.
            </h2>
            <p className="max-w-prose text-sm leading-[1.6] text-ink-muted">
              One continuous dispatch thread keeps donors, volunteers, and hospital wards aligned.
            </p>
          </div>
          <Link
            href="/register"
            className={cn(
              buttonVariants({ variant: "secondary", size: "lg" }),
              "shrink-0"
            )}
          >
            Start a Request
          </Link>
        </Reveal>

        <div className="relative">
          <div
            className="absolute top-5 right-6 left-6 hidden h-px bg-thread md:block"
            aria-hidden="true"
          />
          <div className="relative grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {howItWorksSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <Reveal key={step.number} delay={index * 0.06} className="h-full">
                  <Card className="uiverse-card relative z-10 h-full gap-4 rounded-md border-line bg-paper p-6">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex size-10 items-center justify-center rounded-full border border-thread bg-thread-soft font-mono text-[13px] leading-[1.4] font-medium text-thread-ink tabular-nums">
                        {step.number}
                      </span>
                      <Icon
                        className="size-5 text-ink"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-[17px] leading-[1.3] font-semibold tracking-[-0.02em] text-ink">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-[1.6] text-pretty text-ink-muted">
                      {step.description}
                    </p>
                  </Card>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
