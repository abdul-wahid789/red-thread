import Link from "next/link";

import { Reveal } from "@/components/motion/Reveal";
import { FOOTER_COLUMNS } from "./content";
import { container } from "./styles";

const footerLink =
  "inline-flex rounded-sm text-sm font-medium text-white transition-colors duration-150 hover:text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

/**
 * Landing footer (FR-P5): brand + thread knot, three link columns, legal bar,
 * and the oversized cropped wordmark. Flat ink ground, no blur or gradient.
 */
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className={container}>
        <Reveal className="grid gap-10 py-14 lg:grid-cols-12 lg:gap-8 lg:py-16">
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label="RedThread home"
              className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            >
              <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="size-7">
                <path
                  d="M8.5 21.75C13.5 21.75 14.25 10.25 23.5 10.25"
                  className="stroke-thread"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx="7.5" cy="21.75" r="3.75" fill="#ffffff" />
                <circle cx="24.5" cy="10.25" r="3.5" stroke="#ffffff" strokeWidth="2.25" />
              </svg>
              <span className="text-[17px] leading-none font-semibold tracking-[-0.02em]">
                RedThread
              </span>
            </Link>

            <p className="mt-4 max-w-[18rem] text-sm leading-relaxed text-white/65">
              One thread between a patient and a donor who is actually eligible
              to give.
            </p>

            <p className="mt-5 inline-flex items-start gap-3 text-sm leading-relaxed text-white/65">
              <svg
                width="48"
                height="10"
                viewBox="0 0 48 10"
                fill="none"
                aria-hidden="true"
                className="mt-1.5 shrink-0"
              >
                <path d="M0 5H38" className="stroke-thread" strokeWidth="2" />
                <circle cx="43" cy="5" r="4" className="fill-thread" />
              </svg>
              <span>The thread ends with a donor who shows up.</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading}>
                <h3 className="text-xs leading-none font-medium tracking-[0.02em] text-white/50">
                  {column.heading}
                </h3>
                <ul className="mt-4 space-y-3">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className={footerLink}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="flex flex-col gap-1.5 border-t border-white/10 py-5 text-xs leading-relaxed text-white/55 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <span>© 2026 RedThread. Built for donors across Bangladesh.</span>
          <span>Bangla localization [TBD]</span>
        </div>

        <div aria-hidden="true" className="pointer-events-none overflow-hidden select-none">
          <p className="translate-y-[8%] text-center text-[clamp(5.25rem,16vw,14.5rem)] leading-[0.74] font-semibold tracking-[-0.04em] whitespace-nowrap text-white/[0.07]">
            RedThread
          </p>
        </div>
      </div>
    </footer>
  );
}
