import Link from "next/link";
import { footerColumns, footerTagline } from "./footer.data";

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col gap-3">
          <Link
            href="/"
            className="flex w-fit items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 28 28"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <circle cx="7" cy="14" r="4" fill="currentColor" className="text-ink" />
              <circle
                cx="21"
                cy="14"
                r="4"
                stroke="currentColor"
                strokeWidth="2"
                className="text-ink"
              />
              <path
                d="M11 14H17"
                stroke="#DC2626"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-[17px] leading-[1.3] font-semibold tracking-[-0.02em] text-ink">
              RedThread
            </span>
          </Link>
          <p className="text-xs leading-[1.4] font-medium text-ink-muted">
            {footerTagline}
          </p>
        </div>

        {footerColumns.map((column) => (
          <div key={column.title} className="flex flex-col gap-2">
            <h2 className="text-xs leading-[1.4] font-medium tracking-wider text-ink uppercase">
              {column.title}
            </h2>
            <ul className="flex flex-col gap-2">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="rounded-[4px] text-sm leading-[1.6] text-ink-muted transition-colors duration-150 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
