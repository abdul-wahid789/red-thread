import Image from "next/image";
import Link from "next/link";
import { Mail, MessageCircle, Send } from "lucide-react";
import { SocialLinksCard } from "./SocialLinksCard";
import { footerColumns, footerContact, footerTagline } from "./footer.data";

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper print:hidden">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.2fr]">
          {/* Brand & Socials */}
          <div className="flex flex-col gap-3.5">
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
            <p className="max-w-xs text-xs leading-relaxed font-medium text-ink-muted">
              {footerTagline}
            </p>
            <div className="pt-1">
              <SocialLinksCard />
            </div>
          </div>

          {/* Platform & Resources Columns */}
          {footerColumns.map((column) => (
            <div key={column.title} className="flex flex-col gap-3">
              <h2 className="text-xs leading-[1.4] font-semibold tracking-wider text-ink-muted uppercase">
                {column.title}
              </h2>
              <ul className="flex flex-col gap-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="rounded-[4px] text-sm leading-[1.5] text-ink-muted transition-colors duration-150 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact & Dispatch Column */}
          <div className="flex flex-col gap-3">
            <h2 className="text-xs leading-[1.4] font-semibold tracking-wider text-ink-muted uppercase">
              Contact &amp; Dispatch
            </h2>

            <a
              href={`mailto:${footerContact.email}`}
              className="inline-flex w-fit items-center gap-2 rounded-[4px] text-sm text-ink-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
            >
              <Mail className="size-3.5 shrink-0 text-thread" aria-hidden="true" />
              <span className="break-all">{footerContact.email}</span>
            </a>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={footerContact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:text-emerald-300"
              >
                <MessageCircle className="size-3.5 text-emerald-600" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={footerContact.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-sky-500/40 hover:bg-sky-500/10 hover:text-sky-700 dark:hover:text-sky-300"
              >
                <Send className="size-3.5 text-sky-600" aria-hidden="true" />
                Telegram
              </a>
            </div>

            <Link
              href="/#contact"
              className="mt-0.5 w-fit text-xs font-medium text-thread transition-colors hover:underline"
            >
              Send a message to dispatch desk →
            </Link>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-line py-5 text-xs text-ink-muted sm:flex-row">
          <p>© 2026 RedThread | All rights reserved</p>
          <p className="inline-flex items-center gap-1.5">
            <span>Powered By:</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-ink">
              <span className="size-1.5 rounded-full bg-thread" aria-hidden="true" />
              RedThread
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
