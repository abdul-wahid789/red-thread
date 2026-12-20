import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { STEPS } from "./content";
import { container, sectionTitle } from "./styles";

/** "What one hour does" — the donation journey in three hairline columns. */
export function Steps() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="steps-heading"
      className="border-t border-line"
    >
      <div className={`${container} py-16 lg:py-20`}>
        <Reveal>
          <h2 id="steps-heading" className={sectionTitle}>
            What one hour does.
          </h2>
        </Reveal>

        <StaggerGroup as="ol" className="mt-9 grid border-t border-line md:grid-cols-3">
          {STEPS.map((step) => (
            <StaggerItem
              key={step.number}
              as="li"
              className="border-b border-line py-6 last:border-b-0 md:border-b-0 md:border-l md:border-line md:px-8 md:py-7 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
            >
              <span className="font-mono text-[13px] font-medium text-ink-muted">
                {step.number}
              </span>
              <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.025em] text-ink">
                {step.title}
              </h3>
              <p className="mt-2.5 max-w-[19rem] text-[15px] leading-[1.62] text-ink-muted">
                {step.body}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
