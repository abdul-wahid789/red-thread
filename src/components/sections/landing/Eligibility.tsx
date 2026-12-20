import { Check } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { PLEDGE_CHECKS } from "./content";
import { Compatibility } from "./Compatibility";
import { container, metaTag, sectionLead, sectionTitle } from "./styles";

/**
 * Featured section (FR-P3): what RedThread checks before accepting a pledge,
 * plus an interactive whole-blood compatibility picker.
 */
export function Eligibility() {
  return (
    <section
      id="eligibility"
      aria-labelledby="eligibility-heading"
      className="border-t border-line"
    >
      <div className={`${container} py-16 lg:py-24`}>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 id="eligibility-heading" className={sectionTitle}>
                Can I give today?
              </h2>
              <p className={`${sectionLead} mt-4 max-w-[27rem]`}>
                RedThread checks three things the moment you pledge. The donation
                centre&apos;s medical team makes the final call — we never promise
                a match the rules don&apos;t allow.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <Compatibility />
            </Reveal>
          </div>

          <Reveal className="lg:col-span-7" delay={0.12}>
            <div className="overflow-hidden rounded-xl border border-line bg-paper">
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line px-5 py-4 sm:px-6">
                <h3 className="text-[15px] font-semibold tracking-[-0.02em] text-ink">
                  Before a pledge is accepted
                </h3>
                <span className={metaTag}>Checked by RedThread</span>
              </div>

              <StaggerGroup as="ul" delay={0.16}>
                {PLEDGE_CHECKS.map((check) => (
                  <StaggerItem
                    key={check.meta}
                    as="li"
                    className="grid grid-cols-[24px_minmax(0,1fr)_auto] items-center gap-3 border-b border-line px-5 py-5 sm:gap-4 sm:px-6"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex size-6 items-center justify-center rounded-md border border-ink bg-paper"
                    >
                      <Check className="size-3.5 text-ink" strokeWidth={2.5} />
                    </span>
                    <p className="text-[15px] leading-snug font-medium text-ink">
                      {check.label}
                    </p>
                    <span className="font-mono text-[11px] whitespace-nowrap text-ink-muted sm:text-xs">
                      {check.meta}
                    </span>
                  </StaggerItem>
                ))}
              </StaggerGroup>

              <p className="bg-surface px-5 py-4 text-[13px] leading-relaxed text-ink-muted sm:px-6">
                Eligibility is the one promise we don&apos;t stretch: whole-blood
                compatibility, a 90-day gap since your last whole-blood
                donation, and one donor per request. The donation centre&apos;s
                medical team makes the final call.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
