"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGroup,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  LayoutDashboard,
  LogOut,
  Menu as MenuIcon,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export type NavbarUser = {
  name: string;
  email?: string | null;
  role?: "donor" | "volunteer" | "admin";
};

export type NavbarProps = {
  /** Auth slot: omit or pass `null` for signed-out visitors. */
  user?: NavbarUser | null;
  /** Auth slot: wire to the session client's sign-out call. */
  onSignOut?: () => void | Promise<void>;
};

type NavLink = {
  label: string;
  href: string;
  matches?: readonly string[];
};

const NAV_LINKS: readonly NavLink[] = [
  {
    label: "Requests",
    href: "/blood-requests",
    matches: [
      "/blood-requests",
      "/dashboard/create-donation-request",
      "/dashboard/my-donation-requests",
    ],
  },
  { label: "Find donors", href: "/search" },
  { label: "Funding", href: "/funding", matches: ["/funding", "/dashboard/funding"] },
];

const SCROLL_THRESHOLD = 8;
const ACTIVE_INDICATOR_ID = "nav-active-thread";
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const drawerListVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.04 } },
};

const drawerItemVariants: Variants = {
  hidden: { opacity: 0, x: 12 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.2, ease: EASE_OUT } },
};

function isActivePath(pathname: string | null, link: NavLink) {
  if (!pathname) return false;
  const targets = link.matches ?? [link.href];
  return targets.some(
    (target) => pathname === target || pathname.startsWith(`${target}/`)
  );
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "RT";
  return parts
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

const focusRingInk =
  "outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

const primaryCtaClass = cn(
  "inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-thread px-4 text-sm font-medium tracking-[-0.005em] text-white",
  "outline-none transition-colors duration-150 hover:bg-thread-deep active:bg-thread-deep motion-reduce:transition-none",
  "focus-visible:ring-2 focus-visible:ring-thread focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
);

const ghostActionClass = cn(
  "inline-flex h-10 items-center justify-center rounded-full px-3.5 text-sm font-medium tracking-[-0.005em] text-ink-muted",
  "transition-colors duration-150 hover:bg-ink/5 hover:text-ink motion-reduce:transition-none",
  focusRingInk
);

const iconButtonClass = cn(
  "inline-flex size-10 items-center justify-center rounded-full text-ink",
  "transition-colors duration-150 hover:bg-ink/5 motion-reduce:transition-none",
  focusRingInk
);

const drawerSecondaryClass = cn(
  "flex h-11 w-full items-center justify-center rounded-full border border-line px-4 text-sm font-medium tracking-[-0.005em] text-ink",
  "transition-colors duration-150 hover:border-ink/20 hover:bg-ink/5 motion-reduce:transition-none",
  focusRingInk
);

const menuItemClass =
  "flex cursor-default items-center gap-2 rounded-md px-2.5 py-2 text-sm font-medium text-ink outline-none select-none focus:bg-ink/5 focus:text-ink data-highlighted:bg-ink/5";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8.5 21.75C13.5 21.75 14.25 10.25 23.5 10.25"
        className="stroke-thread"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="7.5" cy="21.75" r="3.75" className="fill-ink" />
      <circle
        cx="24.5"
        cy="10.25"
        r="3.5"
        className="stroke-ink"
        strokeWidth="2.25"
      />
    </svg>
  );
}

function BrandLockup({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex min-w-0 items-center gap-3.5">
      <Link
        href="/"
        onClick={onNavigate}
        aria-label="RedThread home"
        className={cn(
          "inline-flex shrink-0 items-center gap-2.5 rounded-md",
          focusRingInk
        )}
      >
        <BrandMark className="size-7" />
        <span className="text-[17px] leading-none font-semibold tracking-[-0.02em] text-ink">
          RedThread
        </span>
      </Link>
      <span
        aria-hidden="true"
        className="hidden h-5 w-px shrink-0 bg-line lg:block"
      />
      <span className="hidden text-xs leading-none font-medium tracking-[0.01em] text-ink-muted lg:block">
        Donors across Bangladesh
      </span>
    </div>
  );
}

function UserMenu({
  user,
  onSignOut,
}: {
  user: NavbarUser;
  onSignOut?: () => void | Promise<void>;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Account menu for ${user.name}`}
        className={cn("inline-flex size-10 items-center justify-center rounded-full", focusRingInk)}
      >
        <span
          aria-hidden="true"
          className="inline-flex size-9 items-center justify-center rounded-full border border-line bg-paper text-xs font-semibold tracking-[0.02em] text-ink"
        >
          {getInitials(user.name)}
        </span>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={10}
        className="w-60 rounded-xl border border-line bg-paper p-1.5 text-ink shadow-[0_8px_24px_-12px_rgba(15,23,42,0.18)] ring-0 motion-reduce:animate-none"
      >
        <div className="px-2.5 pt-1.5 pb-2">
          <p className="truncate text-sm font-medium text-ink">{user.name}</p>
          {user.email ? (
            <p className="truncate text-xs font-normal text-ink-muted">
              {user.email}
            </p>
          ) : null}
        </div>
        <DropdownMenuSeparator className="my-1 h-px bg-line" />
        <DropdownMenuItem
          render={<Link href="/dashboard" />}
          className={menuItemClass}
        >
          <LayoutDashboard aria-hidden="true" className="size-4 text-ink-muted" />
          Dashboard
        </DropdownMenuItem>
        {onSignOut ? (
          <>
            <DropdownMenuSeparator className="my-1 h-px bg-line" />
            <DropdownMenuItem
              className={menuItemClass}
              onClick={() => void onSignOut()}
            >
              <LogOut aria-hidden="true" className="size-4 text-ink-muted" />
              Sign out
            </DropdownMenuItem>
          </>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function Navbar({ user = null, onSignOut }: NavbarProps) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > SCROLL_THRESHOLD;
    setScrolled((previous) => (previous === next ? previous : next));
  });

  const closeDrawer = () => setDrawerOpen(false);

  const primaryCta = user
    ? { href: "/dashboard/create-donation-request", label: "Request blood" }
    : { href: "/register", label: "Join as a donor" };

  const initials = user ? getInitials(user.name) : "";

  return (
    <header
      data-scrolled={scrolled ? "true" : "false"}
      className={cn(
        "sticky top-0 z-40 w-full border-b bg-surface",
        "motion-safe:transition-[height,border-color] motion-safe:duration-200 motion-safe:ease-out",
        scrolled ? "h-16 border-line" : "h-[72px] border-transparent"
      )}
    >
      <div className="mx-auto flex h-full w-full max-w-[75rem] items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <BrandLockup />

        <nav aria-label="Primary" className="hidden lg:block">
          <LayoutGroup id="primary-navigation">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const active = isActivePath(pathname, link);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative inline-flex h-10 items-center rounded-md px-3.5 text-sm font-medium tracking-[-0.005em]",
                        "transition-colors duration-150 motion-reduce:transition-none",
                        focusRingInk,
                        active ? "text-ink" : "text-ink-muted hover:text-ink"
                      )}
                    >
                      {link.label}
                      {active ? (
                        <motion.span
                          aria-hidden="true"
                          layoutId={ACTIVE_INDICATOR_ID}
                          className="absolute inset-x-3.5 bottom-0 h-[2px] rounded-full bg-ink"
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : {
                                  type: "spring",
                                  stiffness: 480,
                                  damping: 38,
                                  mass: 0.7,
                                }
                          }
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </LayoutGroup>
        </nav>

        <div className="hidden items-center gap-1.5 lg:flex">
          {user ? (
            <UserMenu user={user} onSignOut={onSignOut} />
          ) : (
            <Link href="/login" className={ghostActionClass}>
              Sign in
            </Link>
          )}
          <Link href={primaryCta.href} className={cn(primaryCtaClass, "ml-1")}>
            {primaryCta.label}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>

        <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
          <SheetTrigger
            aria-label="Open navigation menu"
            className={cn(iconButtonClass, "lg:hidden")}
          >
            <MenuIcon aria-hidden="true" className="size-5" />
          </SheetTrigger>
          <SheetContent
            side="right"
            showCloseButton={false}
            aria-modal="true"
            overlayClassName="bg-ink/25 backdrop-blur-none supports-backdrop-filter:backdrop-blur-none motion-reduce:transition-none"
            className={cn(
              "gap-0 border-l border-line bg-surface p-0 text-ink shadow-none outline-none motion-reduce:transition-none",
              "data-[side=right]:w-[min(22rem,calc(100vw-2rem))] data-[side=right]:max-w-[calc(100vw-2rem)]"
            )}
          >
            <SheetHeader className="flex-row items-center justify-between gap-3 border-b border-line px-5 py-4">
              <div className="min-w-0">
                <SheetTitle className="flex items-center gap-2.5 text-[17px] leading-none font-semibold tracking-[-0.02em] text-ink">
                  <BrandMark className="size-7" />
                  RedThread
                </SheetTitle>
                <SheetDescription className="mt-1.5 text-xs leading-none font-medium tracking-[0.01em] text-ink-muted">
                  Donors across Bangladesh
                </SheetDescription>
              </div>
              <SheetClose
                aria-label="Close navigation menu"
                className={cn(iconButtonClass, "shrink-0")}
              >
                <X aria-hidden="true" className="size-5" />
              </SheetClose>
            </SheetHeader>

            <motion.nav
              aria-label="Mobile"
              initial={reduceMotion ? false : "hidden"}
              animate="visible"
              variants={drawerListVariants}
              className="flex flex-1 flex-col overflow-y-auto px-5 pt-2 pb-6"
            >
              <ul className="flex flex-col">
                {NAV_LINKS.map((link) => {
                  const active = isActivePath(pathname, link);
                  return (
                    <motion.li
                      key={link.href}
                      variants={drawerItemVariants}
                      className="border-b border-line/80"
                    >
                      <Link
                        href={link.href}
                        onClick={closeDrawer}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex h-14 items-center justify-between gap-3 rounded-md text-[15px] font-medium tracking-[-0.005em]",
                          "transition-colors duration-150 motion-reduce:transition-none",
                          focusRingInk,
                          active ? "text-ink" : "text-ink-muted hover:text-ink"
                        )}
                      >
                        <span>{link.label}</span>
                        {active ? (
                          <span
                            aria-hidden="true"
                            className="size-1.5 rounded-full bg-ink"
                          />
                        ) : (
                          <ArrowRight
                            aria-hidden="true"
                            className="size-4 text-ink-muted/70"
                          />
                        )}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <motion.div
                variants={drawerItemVariants}
                className="mt-auto space-y-3 pt-8"
              >
                {user ? (
                  <div className="flex items-center gap-3 px-1 pb-1">
                    <span
                      aria-hidden="true"
                      className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-xs font-semibold tracking-[0.02em] text-ink"
                    >
                      {initials}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-ink">
                        {user.name}
                      </p>
                      {user.email ? (
                        <p className="truncate text-xs text-ink-muted">
                          {user.email}
                        </p>
                      ) : null}
                    </div>
                  </div>
                ) : null}

                <Link
                  href={primaryCta.href}
                  onClick={closeDrawer}
                  className={cn(primaryCtaClass, "h-11 w-full")}
                >
                  {primaryCta.label}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>

                {user ? (
                  <>
                    <Link
                      href="/dashboard"
                      onClick={closeDrawer}
                      className={drawerSecondaryClass}
                    >
                      Dashboard
                    </Link>
                    {onSignOut ? (
                      <button
                        type="button"
                        onClick={() => {
                          closeDrawer();
                          void onSignOut();
                        }}
                        className={drawerSecondaryClass}
                      >
                        Sign out
                      </button>
                    ) : null}
                  </>
                ) : (
                  <Link
                    href="/login"
                    onClick={closeDrawer}
                    className={drawerSecondaryClass}
                  >
                    Sign in
                  </Link>
                )}
              </motion.div>
            </motion.nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

export default Navbar;
