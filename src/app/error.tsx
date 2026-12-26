"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  Check,
  Copy,
  Droplet,
  Home,
  LayoutDashboard,
  RefreshCw,
  Search,
} from "lucide-react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const quickLinks = [
  { label: "Index", href: "/", icon: Home, active: true },
  { label: "Requests", href: "/blood-requests", icon: Droplet, active: false },
  { label: "Search", href: "/search", icon: Search, active: false },
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    active: false,
  },
] as const;

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  const [copied, setCopied] = useState(false);
  const errorId = error.digest ?? "rt_err_boundary_8841";

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(errorId);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors.
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      {/* Top Status Header */}
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt=""
              width={24}
              height={20}
              className="h-5 w-auto object-contain"
            />
            <span className="text-sm font-semibold tracking-tight text-ink">
              RedThread
            </span>
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
            <span className="size-1.5 rounded-full bg-emerald-500" />
            Core Network Online
          </span>
        </div>
      </header>

      {/* Main Centered Error Card */}
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col items-center justify-center gap-5 px-5 py-12">
        <div className="w-full overflow-hidden rounded-xl border border-line border-t-2 border-t-thread bg-paper p-6 shadow-sm sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex size-10 items-center justify-center rounded-lg border border-thread/20 bg-thread-soft text-thread">
              <AlertTriangle className="size-5" aria-hidden="true" />
            </span>
            <span className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-ink-muted">
              ERR_BOUNDARY
            </span>
          </div>

          <h1 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
            Something went wrong loading this view.
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            An unexpected error interrupted this page. Your active blood
            requests, donor profile, and session data remain safely preserved.
          </p>

          <div className="mt-5">
            <p className="text-[10px] font-semibold tracking-wider text-ink-muted uppercase">
              Affected Route Context
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {quickLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    item.active
                      ? "border-thread/30 bg-thread-soft text-thread-ink"
                      : "border-line bg-surface text-ink-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="uiverse-btn-shine inline-flex h-10 items-center gap-2 rounded-lg bg-thread px-5 text-sm font-semibold text-on-thread transition-colors hover:bg-thread-deep"
            >
              <RefreshCw className="size-4" aria-hidden="true" />
              Try Again
            </button>
            <Link
              href="/"
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              <Home className="size-4" aria-hidden="true" />
              Go to Index
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p className="font-mono text-xs text-ink-muted">
              Error ID: <span className="text-ink">{errorId}</span>
            </p>
            <button
              type="button"
              onClick={handleCopyId}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-ink"
            >
              {copied ? (
                <>
                  <Check className="size-3.5 text-emerald-600" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="size-3.5 text-ink-muted" />
                  Copy ID
                </>
              )}
            </button>
          </div>
        </div>

        {/* Bottom Workspace Quick Links */}
        <div className="grid w-full grid-cols-2 gap-2.5 sm:grid-cols-4">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center justify-center gap-2 rounded-lg border border-line bg-paper px-3 py-2.5 text-xs font-medium text-ink transition-colors hover:border-thread hover:text-thread"
              >
                <Icon className="size-3.5 text-thread" aria-hidden="true" />
                {item.label}
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
