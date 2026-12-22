import Link from "next/link";

import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { cn } from "@/lib/utils";
import { WORKFLOW_STEPS } from "./content";
import { container, outlineButton } from "./styles";
import { SectionIntro } from "./ui";

/** From request to bedside: the three steps, separated by hairlines. */
export function Workflow() {
  return (
    <section
      id="workflow"
      aria-labelledby="workflow-heading"
      className="border-y border-line bg-paper"
    >
      <div className={cn(container, "py-12 lg:py-24")}>
        <Reveal>
          <SectionIntro
            id="workflow-heading"
            title="From request to bedside in three clear steps."
            lead="One continuous thread keeps donors, requesters, volunteers and hospital wards aligned."
            action={
              <Link href="/sign-up" className={outlineButton}>
                Create an account
              </Link>
            }
          />
        </Reveal>

        <StaggerGroup
          as="ol"
          className="mt-10 grid border-t border-line md:grid-cols-3"
        >
          {WORKFLOW_STEPS.map((step) => (
            <StaggerItem
              key={step.id}
              as="li"
              className="border-b border-line py-6 last:border-b-0 md:border-b-0 md:border-l md:border-line md:px-8 md:py-7 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
            >
              <span className="font-mono text-[13px] font-medium text-ink-muted tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-3 text-[17px] leading-snug font-semibold tracking-[-0.02em] text-ink">
                {step.title}
              </h3>
              <p className="mt-2.5 max-w-[21rem] text-[15px] leading-[1.62] text-ink-muted text-pretty">
                {step.body}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
