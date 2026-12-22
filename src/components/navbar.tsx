"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Dialog } from "@base-ui/react/dialog";
import { ArrowRight, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

const navLinks = [
  { label: "Demand", href: "#demand" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Roles", href: "#roles" },
  { label: "Eligibility", href: "#eligibility" },
];

function BrandLockup() {
  return (
    <Link
      href="/"
      className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
    >
      <Image
        src="/logo.png"
        alt=""
        width={32}
        height={27}
        priority
        className="h-7 w-auto shrink-0 object-contain"
      />
      <span className="whitespace-nowrap text-[17px] leading-[1.3] font-semibold tracking-[-0.02em] text-ink">
        RedThread
      </span>
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <div
        className={`mx-auto max-w-[1408px] rounded-xl border backdrop-blur-md transition-[height,background-color,border-color,box-shadow] duration-200 ease-out motion-reduce:transition-none ${
          scrolled
            ? "h-16 border-line/90 bg-paper/80 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.12)]"
            : "h-[72px] border-line/75 bg-paper/85"
        }`}
      >
        <div className="mx-auto flex h-full w-full max-w-[1264px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand + tagline */}
          <div className="flex min-w-0 items-center gap-3.5">
            <BrandLockup />
            <span
              className="hidden h-4 w-px shrink-0 bg-line min-[1200px]:inline-block"
              aria-hidden="true"
            />
            <span className="hidden whitespace-nowrap text-xs leading-[1.4] font-medium text-ink-muted min-[1200px]:inline-block">
              Connected by kindness. Bound by life.
            </span>
          </div>

          {/* Primary navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex h-10 items-center whitespace-nowrap rounded-md px-3.5 text-sm leading-[1.4] font-medium tracking-[-0.005em] text-ink-muted transition-colors duration-150 ease-out hover:bg-ink/5 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 motion-reduce:transition-none"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle />
            <Link
              href="/login"
              className="hidden h-10 items-center whitespace-nowrap rounded-md px-4 text-sm leading-[1.4] font-medium tracking-[-0.005em] text-ink-muted transition-colors duration-150 ease-out hover:bg-ink/5 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 sm:inline-flex motion-reduce:transition-none"
            >
              Sign in
            </Link>
            <Link
              href="/register"
              className="hidden h-10 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-thread px-4 text-sm leading-[1.4] font-medium tracking-[-0.005em] text-on-thread transition-colors duration-150 ease-out hover:bg-thread-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-thread focus-visible:ring-offset-2 sm:inline-flex motion-reduce:transition-none"
            >
              Offer Blood
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </Link>

            {/* Mobile menu trigger */}
            <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
              <Dialog.Trigger
                aria-label="Open navigation menu"
                className="inline-flex size-10 items-center justify-center rounded-md text-ink transition-colors duration-150 ease-out hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 lg:hidden motion-reduce:transition-none"
              >
                <Menu className="size-5" aria-hidden="true" />
              </Dialog.Trigger>

              <Dialog.Portal>
                <Dialog.Backdrop className="fixed inset-0 z-50 bg-ink/25 transition-opacity duration-200 ease-out data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
                <Dialog.Popup className="fixed inset-y-0 right-0 z-50 flex w-[min(22rem,100vw-2rem)] flex-col border-l border-line bg-surface transition-transform duration-200 ease-out data-[ending-style]:translate-x-full data-[starting-style]:translate-x-full motion-reduce:transition-none">
                  <Dialog.Title className="sr-only">Navigation</Dialog.Title>
                  <div className="flex h-[72px] items-center justify-between border-b border-line px-5">
                    <BrandLockup />
                    <Dialog.Close
                      aria-label="Close navigation menu"
                      className="inline-flex size-10 items-center justify-center rounded-md text-ink transition-colors duration-150 ease-out hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 motion-reduce:transition-none"
                    >
                      <X className="size-5" aria-hidden="true" />
                    </Dialog.Close>
                  </div>

                  <nav
                    aria-label="Mobile navigation"
                    className="flex-1 overflow-y-auto"
                  >
                    {navLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="flex h-14 items-center justify-between border-b border-line px-5 text-sm leading-[1.4] font-medium tracking-[-0.005em] text-ink-muted transition-colors duration-150 ease-out hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-inset motion-reduce:transition-none"
                      >
                        {link.label}
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </a>
                    ))}
                  </nav>

                  <div className="flex flex-col gap-3 border-t border-line p-5">
                    <Link
                      href="/register"
                      onClick={() => setMenuOpen(false)}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-thread px-5 text-sm leading-[1.4] font-medium tracking-[-0.005em] text-on-thread transition-colors duration-150 ease-out hover:bg-thread-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-thread focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none"
                    >
                      Offer Blood
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/login"
                      onClick={() => setMenuOpen(false)}
                      className="inline-flex h-11 items-center justify-center rounded-md border border-line bg-paper px-5 text-sm leading-[1.4] font-medium tracking-[-0.005em] text-ink transition-colors duration-150 ease-out hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface motion-reduce:transition-none"
                    >
                      Sign in
                    </Link>
                  </div>
                </Dialog.Popup>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </div>
    </header>
  );
}
