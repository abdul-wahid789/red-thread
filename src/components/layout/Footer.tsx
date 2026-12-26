import Image from "next/image";
import Link from "next/link";
import { SocialLinksCard } from "./SocialLinksCard";
import { footerColumns, footerTagline } from "./footer.data";

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper print:hidden">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3">
            <Link
              href="/"
              className="flex w-fit items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
            >
              <Image
                src="/logo.png"
                alt=""
                width={32}
                height={27}
                className="h-7 w-auto shrink-0 object-contain"
              />
              <span className="text-[17px] leading-[1.3] font-semibold tracking-[-0.02em] text-ink">
                RedThread
              </span>
            </Link>
            <p className="text-xs leading-[1.4] font-medium text-ink-muted">
              {footerTagline}
            </p>
            <div className="pt-1">
              <SocialLinksCard />
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title} className="flex flex-col gap-2.5">
              <h2 className="text-xs leading-[1.4] font-semibold tracking-wider text-ink-muted uppercase">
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

        <div className="flex flex-col items-center justify-between gap-2 border-t border-line py-5 text-xs text-ink-muted sm:flex-row">
          <p>© 2026 RedThread | All rights reserved</p>
          <p>
            Powered By:{" "}
            <span className="font-semibold text-ink">RedThread</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
