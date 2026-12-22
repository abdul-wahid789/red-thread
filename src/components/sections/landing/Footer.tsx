import Link from "next/link";

import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import { EMERGENCY_NOTE, FOOTER_COLUMNS } from "./content";
import { container } from "./styles";

const footerLink =
  "inline-flex rounded-sm text-sm font-medium text-white/80 transition-colors duration-150 hover:text-white motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

/** Closing footer on flat ink: brand, three link columns, emergency note. */
export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className={container}>
        <Reveal className="grid grid-cols-1 gap-10 py-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label="RedThread home"
              className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
            >
              <svg
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                className="size-7"
              >
                <path
                  d="M8.5 21.75C13.5 21.75 14.25 10.25 23.5 10.25"
                  className="stroke-thread"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <circle cx="7.5" cy="21.75" r="3.75" fill="#ffffff" />
                <circle
                  cx="24.5"
                  cy="10.25"
                  r="3.5"
                  stroke="#ffffff"
                  strokeWidth="2.25"
                />
              </svg>
              <span className="text-[17px] leading-none font-semibold tracking-[-0.02em]">
                RedThread
              </span>
            </Link>
            <p className="mt-4 max-w-[20rem] text-sm leading-relaxed text-white/65">
              Connected by kindness. Bound by life. RedThread connects people
              who need blood with nearby eligible donors across Bangladesh, by
              blood group, district and upazila.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading}>
                <h3 className="text-xs leading-none font-medium text-white/50">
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

        <div
          className={cn(
            "flex flex-col gap-2 border-t border-white/10 py-5 text-xs leading-relaxed text-white/55",
            "lg:flex-row lg:items-start lg:justify-between lg:gap-8"
          )}
        >
          <p className="max-w-[42rem]">{EMERGENCY_NOTE}</p>
          <p className="shrink-0">© 2026 RedThread</p>
        </div>
      </div>
    </footer>
  );
}
