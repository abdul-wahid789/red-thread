import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { cn } from "@/lib/utils";
import { OVERSIGHT_FEATURES } from "./content";
import { container } from "./styles";
import { SectionIntro } from "./ui";

/** Admin responsibilities as a plain hairline list, no stat claims or icon tiles. */
export function Oversight() {
  return (
    <section aria-labelledby="oversight-heading" className="bg-surface">
      <div className={cn(container, "py-12 lg:py-24")}>
        <Reveal>
          <SectionIntro
            id="oversight-heading"
            title="Oversight, end to end."
            lead="Admins see the whole thread — accounts and roles, every request, all funding records and the audit log. Volunteer access stops at request management."
          />
        </Reveal>

        <StaggerGroup as="ul" className="mt-10 border-t border-line">
          {OVERSIGHT_FEATURES.map((feature) => (
            <StaggerItem
              key={feature.id}
              as="li"
              className="grid gap-1.5 border-b border-line py-6 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] sm:gap-8"
            >
              <h3 className="text-[17px] leading-snug font-semibold tracking-[-0.02em] text-ink">
                {feature.title}
              </h3>
              <p className="max-w-[38rem] text-[15px] leading-[1.62] text-ink-muted text-pretty">
                {feature.body}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
