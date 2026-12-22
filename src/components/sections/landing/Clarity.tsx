import { Check } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { cn } from "@/lib/utils";
import { CLARITY_POINTS } from "./content";
import { container } from "./styles";
import { TimelineCard } from "./TimelineCard";
import { ArrowLink, SectionIntro } from "./ui";

/** Value band: what a donor or requester can see, beside a sample timeline. */
export function Clarity() {
  return (
    <section aria-labelledby="clarity-heading" className="bg-surface">
      <div
        className={cn(
          container,
          "grid grid-cols-1 gap-10 py-12 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-24"
        )}
      >
        <div className="min-w-0 lg:col-span-6">
          <Reveal>
            <SectionIntro
              id="clarity-heading"
              title="Clarity when minutes matter."
              lead="Whether you are giving blood or requesting units for someone else, you always know where the request stands and what happens next."
            />
          </Reveal>

          <StaggerGroup as="ul" className="mt-8 flex flex-col gap-4">
            {CLARITY_POINTS.map((point) => (
              <StaggerItem key={point.title} as="li" className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-ink bg-paper"
                >
                  <Check className="size-3 text-ink" strokeWidth={2.5} />
                </span>
                <p className="text-[15px] leading-[1.62] text-ink-muted">
                  <strong className="font-medium text-ink">
                    {point.title}.
                  </strong>{" "}
                  {point.body}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal delay={0.08} className="mt-8">
            <ArrowLink href="/sign-up">Create an account</ArrowLink>
          </Reveal>
        </div>

        <Reveal className="min-w-0 lg:col-span-6" delay={0.08}>
          <TimelineCard />
        </Reveal>
      </div>
    </section>
  );
}
