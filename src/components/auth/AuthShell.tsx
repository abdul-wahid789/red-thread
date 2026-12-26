"use client";

import { useEffect, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import heroImage from "@/assets/images/hero.jpg";
import { HeroOpenCount } from "@/components/hero-open-count";
import { Footer } from "@/components/layout/Footer";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { useSession } from "@/lib/auth-client";

interface AuthShellProps {
  mode: "login" | "register";
  children: ReactNode;
}

const stats = [
  { label: "Open", value: "40" },
  { label: "Avg. Match", value: "6 min" },
  { label: "Cooldown", value: "90 days" },
];

const tabs = [
  { id: "login", label: "Sign In", href: "/login" },
  { id: "register", label: "Create Account", href: "/register" },
] as const;

export function AuthShell({ mode, children }: AuthShellProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, isPending } = useSession();
  const rawCallback = searchParams.get("callbackUrl");
  const callbackUrl =
    rawCallback && rawCallback.startsWith("/") && !rawCallback.startsWith("//")
      ? rawCallback
      : "/dashboard";

  useEffect(() => {
    if (!isPending && session?.user) {
      router.replace(callbackUrl);
    }
  }, [isPending, session?.user, router, callbackUrl]);

  if (!isPending && session?.user) {
    return null;
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="grid min-h-screen grid-cols-1 bg-surface lg:grid-cols-[44%_56%]">
        {/* Left editorial panel (desktop) */}
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-ink p-8 text-paper lg:flex xl:p-10">
          <Image
            src={heroImage}
            alt=""
            fill
            priority
            sizes="44vw"
            className="object-cover object-center opacity-30"
          />
          <div
            className="absolute inset-0 bg-linear-to-br from-ink/95 via-[#7F1D1D]/85 to-thread/70"
            aria-hidden="true"
          />

          {/* Top bar */}
          <div className="relative z-10 flex items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <Image
                src="/logo.png"
                alt=""
                width={28}
                height={24}
                className="h-6 w-auto shrink-0 object-contain brightness-0 invert"
              />
              <span className="text-[17px] leading-[1.3] font-semibold tracking-[-0.02em] text-paper">
                RedThread
              </span>
            </Link>

            <Link
              href="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-paper/20 bg-paper/10 px-3.5 text-xs font-medium text-paper transition-colors hover:bg-paper/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              Back to Home
            </Link>
          </div>

          {/* Centerpiece */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 my-auto flex max-w-md flex-col gap-5 py-8"
          >
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-paper/20 bg-paper/10 px-3 py-1 text-[11px] font-medium tracking-wider text-paper uppercase">
              <span className="size-1.5 rounded-full bg-thread" aria-hidden="true" />
              Connected by kindness. Bound by life.
            </p>

            <h1 className="text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-paper xl:text-4xl">
              One continuous thread from donor to bedside.
            </h1>

            <p className="text-sm leading-[1.6] text-paper/80">
              Sign in to post urgent hospital requests, coordinate verified
              donor matches with clear ETAs, or track your 90-day safe recovery
              cooldown.
            </p>

            <div className="grid grid-cols-3 gap-3 pt-1">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg border border-paper/15 bg-ink/55 px-3.5 py-3"
                >
                  <p className="text-[11px] font-medium text-paper/70">
                    {stat.label}
                  </p>
                  <p className="mt-1 font-mono text-lg font-semibold text-paper tabular-nums">
                    {stat.label === "Open" ? <HeroOpenCount /> : stat.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Bottom live match card */}
            {/* <div className="relative z-10 rounded-lg border border-paper/15 bg-ink/60 p-4">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="rounded bg-thread-soft px-2 py-0.5 font-mono font-semibold text-thread-ink">
                  O- Urgent
                </span>
                <span className="text-paper/75">Square Hospital · ICU Ward 4</span>
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 text-xs font-medium text-paper">
                <span className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-paper" aria-hidden="true" />
                  Farhana R.
                </span>
                <span className="h-px flex-1 bg-thread" aria-hidden="true" />
                <span className="flex items-center gap-2 text-paper/85">
                  Matched · 18m ETA
                  <span
                    className="size-2 rounded-full border border-paper"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </div> */}
        </aside>

        {/* Right form panel */}
        <div className="flex min-h-screen flex-col lg:min-h-0">
          {/* Mobile top bar */}
          <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-paper/85 px-4 backdrop-blur-md sm:px-6 lg:hidden">
            <Link href="/" className="inline-flex items-center gap-2">
              <Image
                src="/logo.png"
                alt=""
                width={28}
                height={24}
                className="h-6 w-auto shrink-0 object-contain"
              />
              <span className="text-[17px] font-semibold tracking-[-0.02em] text-ink">
                RedThread
              </span>
            </Link>
            <div className="flex items-center gap-1">
              <ThemeToggle />
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:bg-surface hover:text-ink"
              >
                <ArrowLeft className="size-3.5" aria-hidden="true" />
                Home
              </Link>
            </div>
          </header>

          <main className="flex flex-1 flex-col items-center justify-center px-4 py-8 sm:px-8">
            <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-md rounded-xl border border-line border-t-2 border-t-thread bg-paper p-6 sm:p-8"
          >
            {/* Tab switcher */}
            <div
              role="tablist"
              aria-label="Authentication mode"
              className="mb-6 grid grid-cols-2 rounded-lg border border-line bg-surface p-1"
            >
              {tabs.map((tab) => {
                const active = tab.id === mode;
                return (
                  <Link
                    key={tab.id}
                    href={tab.href}
                    role="tab"
                    aria-selected={active}
                    className={`relative z-10 flex h-9 items-center justify-center rounded-md text-sm font-medium transition-colors ${
                      active ? "text-ink" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="auth-tab-pill"
                        transition={{ type: "spring", stiffness: 450, damping: 36 }}
                        className="absolute inset-0 -z-10 rounded-md border border-line bg-paper"
                      />
                    )}
                    {tab.label}
                  </Link>
                );
              })}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </main>

        <div className="lg:hidden">
          <Footer />
        </div>
      </div>
      </div>
    </MotionConfig>
  );
}

