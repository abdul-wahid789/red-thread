import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/motion/Reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/StaggerGroup";
import { SAMPLE_REQUESTS } from "./content";
import { container, sectionLead, sectionTitle, textLink } from "./styles";

/**
 * Pending-request preview. This is synthetic sample data (labelled as such)
 * until the public `GET /api/v1/blood-requests` board is wired up; View points
 * at /blood-requests, where the full pending-only list and auth-gated detail
 * pages will live (FR-P6, FR-P7).
 */
export function PendingBoard() {
  return (
    <section
      id="requests"
      aria-labelledby="requests-heading"
      className="border-t border-line"
    >
      <div className={`${container} py-16 lg:py-20`}>
        <Reveal className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div className="max-w-[36rem]">
            <h2 id="requests-heading" className={sectionTitle}>
              On the board right now.
            </h2>
            <p className={`${sectionLead} mt-3 max-w-[34rem]`}>
              A pending request names a patient, a hospital and a time. The
              public board lists pending requests only — opening the full
              details needs an account.
            </p>
          </div>
          <Link href="/blood-requests" className={`${textLink} shrink-0`}>
            All pending requests
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </Reveal>

        <Reveal
          delay={0.05}
          className="mt-8 flex items-center justify-between gap-4 pb-3 text-xs font-medium text-ink-muted"
        >
          <span>Pending</span>
          <span>Sample listing — not real patient data</span>
        </Reveal>

        <StaggerGroup as="ul" delay={0.08} className="border-t border-line">
          {SAMPLE_REQUESTS.map((request) => (
            <StaggerItem
              key={request.recipient}
              as="li"
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 border-b border-line py-5 lg:grid-cols-[5rem_minmax(0,1.1fr)_minmax(0,1.7fr)_10.5rem_auto] lg:gap-x-6 lg:gap-y-0"
            >
              <span className="col-start-1 row-start-1 font-mono text-[28px] leading-none font-medium tracking-[-0.03em] text-ink lg:col-start-auto lg:row-start-auto lg:text-[30px]">
                {request.bloodGroup}
              </span>
              <span className="col-start-2 row-start-1 text-[15px] font-medium text-ink lg:col-start-auto lg:row-start-auto">
                {request.recipient}
              </span>
              <span className="col-span-2 col-start-2 row-start-2 text-sm leading-snug text-ink-muted lg:col-span-1 lg:col-start-auto lg:row-start-auto lg:text-[15px]">
                {request.hospital} · {request.location}
              </span>
              <span className="col-span-2 col-start-2 row-start-3 font-mono text-[13px] leading-snug font-medium text-ink lg:col-span-1 lg:col-start-auto lg:row-start-auto lg:text-sm">
                {request.date} · {request.time}
              </span>
              <Link
                href="/blood-requests"
                aria-label={`View pending ${request.bloodGroup} request in ${request.location}`}
                className={`${textLink} col-start-3 row-start-1 justify-self-end lg:col-start-auto lg:row-start-auto lg:justify-self-auto`}
              >
                View
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <p className="mt-4 text-xs leading-relaxed text-ink-muted">
          Sample data, not real patients. The live board shows pending requests
          only; closed requests leave the list.
        </p>
      </div>
    </section>
  );
}
