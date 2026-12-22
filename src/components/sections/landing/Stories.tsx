import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { cn } from "@/lib/utils";
import { STORIES } from "./content";
import { container } from "./styles";
import { SampleTag, SectionIntro } from "./ui";

/**
 * Authored scenarios, not real testimonials: each quote is labelled and the
 * initials stand for a role, never a named person.
 */
export function Stories() {
  return (
    <section
      aria-labelledby="stories-heading"
      className="border-y border-line bg-paper"
    >
      <div className={cn(container, "py-12 lg:py-24")}>
        <Reveal>
          <SectionIntro
            id="stories-heading"
            title="What the thread feels like."
            lead="Three authored scenarios — a requester, a regular donor and a volunteer — showing how the same rules read from each side."
            meta={<SampleTag>Sample scenarios · not real testimonials</SampleTag>}
          />
        </Reveal>

        <StaggerGroup as="ul" className="mt-10 grid gap-4 md:grid-cols-3 md:gap-5">
          {STORIES.map((story) => (
            <StaggerItem key={story.role} as="li" className="flex">
              <figure className="flex h-full w-full flex-col justify-between gap-6 rounded-xl border border-line bg-paper p-6">
                <blockquote className="text-base leading-[1.62] text-ink text-pretty">
                  “{story.quote}”
                </blockquote>
                <figcaption className="flex items-center gap-3 border-t border-line pt-4">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface font-mono text-xs font-medium text-ink"
                  >
                    {story.initials}
                  </span>
                  <span>
                    <span className="block text-sm font-medium text-ink">
                      {story.role}
                    </span>
                    <span className="block text-xs text-ink-muted">
                      Sample scenario · not a real person
                    </span>
                  </span>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
