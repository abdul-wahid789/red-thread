import Link from "next/link";

import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { cn } from "@/lib/utils";
import { ROLES } from "./content";
import { container, outlineButton } from "./styles";
import { ArrowLink, SectionIntro } from "./ui";

/** Role comparison: three equal hairline columns, no highlighted tier. */
export function Roles() {
  return (
    <section
      id="roles"
      aria-labelledby="roles-heading"
      className="border-y border-line bg-paper"
    >
      <div className={cn(container, "py-12 lg:py-24")}>
        <Reveal>
          <SectionIntro
            id="roles-heading"
            title="One thread, three clear responsibilities."
            lead="Everyone starts as a donor. Volunteers and admins are promoted by an admin."
            action={
              <Link href="/sign-up" className={outlineButton}>
                Create an account
              </Link>
            }
          />
        </Reveal>

        <StaggerGroup
          as="ul"
          className="mt-10 grid overflow-hidden rounded-xl border border-line bg-paper md:grid-cols-3"
        >
          {ROLES.map((role, index) => (
            <StaggerItem
              key={role.id}
              as="li"
              className={cn(
                "flex flex-col justify-between gap-8 p-6 lg:p-7",
                index > 0 &&
                  "border-t border-line md:border-t-0 md:border-l md:border-line"
              )}
            >
              <div className="flex flex-col gap-2.5">
                <span className="text-xs font-medium text-ink-muted">
                  {role.label}
                </span>
                <h3 className="text-[17px] leading-snug font-semibold tracking-[-0.02em] text-ink">
                  {role.title}
                </h3>
                <p className="text-[15px] leading-[1.62] text-ink-muted text-pretty">
                  {role.body}
                </p>
              </div>

              {role.action ? (
                <ArrowLink href={role.action.href} className="self-start">
                  {role.action.label}
                </ArrowLink>
              ) : role.note ? (
                <p className="self-start rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink-muted">
                  {role.note}
                </p>
              ) : null}
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
