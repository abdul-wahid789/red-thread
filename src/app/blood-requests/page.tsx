/*
  Card hover animation adapted from Uiverse.io by thxhtrxn - https://uiverse.io/thxhtrxn/warm-baboon-50
  MIT License, Copyright (c) thxhtrxn
*/
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Droplet,
  LayoutGrid,
  MapPin,
  Table as TableIcon,
} from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { AnimatedNumber } from "@/components/dashboard/AnimatedNumber";
import { MobileRequestCard } from "@/components/dashboard/MobileRequestCard";
import { RequestsTableSkeleton } from "@/components/dashboard/RequestsTableSkeleton";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/navbar";
import { notify } from "@/components/toast";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  getPublicPendingRequests,
  type PublicPendingRequestsResponse,
} from "@/lib/api/donation-requests";
import { cn } from "@/lib/utils";

const bloodGroupFilters = [
  "all",
  "O-",
  "O+",
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
] as const;

const PAGE_LIMIT = 9;

export default function PublicBloodRequestsPage() {
  const [bloodGroup, setBloodGroup] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [page, setPage] = useState(1);
  const [result, setResult] = useState<PublicPendingRequestsResponse | null>(
    null
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    getPublicPendingRequests({
      bloodGroup,
      page,
      limit: PAGE_LIMIT,
    })
      .then((data) => {
        if (!cancelled) setResult(data);
      })
      .catch((err) => {
        if (!cancelled) {
          notify.error(
            err instanceof Error
              ? err.message
              : "Failed to load pending blood requests."
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [bloodGroup, page]);

  const handleGroupChange = (nextGroup: string) => {
    setLoading(true);
    setBloodGroup(nextGroup);
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    setLoading(true);
    setPage(nextPage);
  };

  const items = result?.items ?? [];
  const total = result?.total ?? 0;
  const activeDistricts = result?.activeDistricts ?? 0;
  const totalPages = result?.totalPages ?? 1;

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-surface">
        <Navbar />

        <main className="flex-1">
          {/* Editorial Banner */}
          <section className="relative isolate overflow-hidden border-b border-line bg-[#0B1120] text-slate-50">
            <div
              className="absolute inset-0 bg-linear-to-br from-[#0F172A]/95 via-[#7F1D1D]/85 to-[#DC2626]/70 dark:bg-linear-to-b dark:from-[#0B1120]/90 dark:via-[#0F172A]/80 dark:to-[#0B1120]/95"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_75%_55%_at_50%_20%,rgba(153,27,27,0.38),transparent_70%)] dark:block"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto flex max-w-6xl flex-col justify-between gap-6 px-5 py-12 sm:px-6 lg:flex-row lg:items-center lg:px-8">
              <div className="flex max-w-xl flex-col gap-3">
                <p className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium tracking-wider text-slate-200 uppercase">
                  <span
                    className="size-1.5 rounded-full bg-[#EF4444]"
                    aria-hidden="true"
                  />
                  Live Pending Requests · Public Queue
                </p>
                <h1 className="text-2xl leading-[1.15] font-semibold tracking-[-0.025em] text-white sm:text-3xl">
                  Urgent Blood Donation Requests
                </h1>
                <p className="text-sm leading-[1.6] text-slate-200">
                  Every request listed below is currently pending a verified
                  donor match. Select any request to inspect hospital details
                  and respond.
                </p>
              </div>

              <div className="grid shrink-0 grid-cols-2 gap-3">
                <div className="rounded-lg border border-white/15 bg-[#0F172A]/60 px-5 py-4 backdrop-blur-xs">
                  <p className="text-xs font-medium text-slate-300">
                    Pending Matches
                  </p>
                  <p className="mt-1 text-2xl font-semibold text-white">
                    <AnimatedNumber value={total} />
                  </p>
                </div>
                <div className="rounded-lg border border-white/15 bg-[#0F172A]/60 px-5 py-4 backdrop-blur-xs">
                  <p className="text-xs font-medium text-slate-300">
                    Districts Active
                  </p>
                  <p className="mt-1 text-2xl font-semibold text-white">
                    <AnimatedNumber value={activeDistricts} />
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Filters + Content */}
          <section className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-6 lg:px-8">
            {/* Filter & View Switcher Bar */}
            <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 lg:flex-row lg:items-center">
              <div className="flex flex-wrap items-center gap-2">
                {bloodGroupFilters.map((group) => {
                  const active = bloodGroup === group;
                  return (
                    <button
                      key={group}
                      type="button"
                      onClick={() => handleGroupChange(group)}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors",
                        active
                          ? "border-thread/40 bg-thread-soft text-thread-ink"
                          : "border-line bg-paper text-ink-muted hover:border-ink hover:text-ink"
                      )}
                    >
                      {group === "all" ? "All Groups" : group}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-4 lg:justify-end">
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {total} pending {total === 1 ? "request" : "requests"}
                </span>

                <div className="inline-flex rounded-lg border border-line bg-paper p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode("cards")}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                      viewMode === "cards"
                        ? "bg-surface text-ink"
                        : "text-ink-muted hover:text-ink"
                    )}
                  >
                    <LayoutGrid className="size-3.5" aria-hidden="true" />
                    Cards
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("table")}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                      viewMode === "table"
                        ? "bg-surface text-ink"
                        : "text-ink-muted hover:text-ink"
                    )}
                  >
                    <TableIcon className="size-3.5" aria-hidden="true" />
                    Table
                  </button>
                </div>
              </div>
            </div>

            {/* Loading / Empty / Results */}
            {loading ? (
              viewMode === "cards" ? (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col gap-4 rounded-xl border border-line bg-paper p-5"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex flex-col gap-2">
                          <Skeleton className="h-3 w-20" />
                          <Skeleton className="h-5 w-36" />
                        </div>
                        <Skeleton className="h-6 w-10" />
                      </div>
                      <div className="flex flex-col gap-2">
                        <Skeleton className="h-4 w-44" />
                        <Skeleton className="h-4 w-40" />
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <Skeleton className="h-5 w-16" />
                        <Skeleton className="h-9 w-28" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <RequestsTableSkeleton />
              )
            ) : items.length === 0 ? (
              <div className="flex flex-col items-center gap-3 rounded-xl border border-line bg-paper p-12 text-center">
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-thread-soft text-thread">
                  <Droplet className="size-5" aria-hidden="true" />
                </span>
                <h2 className="text-base font-semibold text-ink">
                  No pending requests found
                </h2>
                <p className="max-w-sm text-sm text-ink-muted">
                  {bloodGroup === "all"
                    ? "All current blood requests have been matched."
                    : `There are no pending ${bloodGroup} requests right now.`}
                </p>
              </div>
            ) : viewMode === "cards" ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {items.map((item, idx) => (
                  <motion.article
                    key={item._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.25,
                      delay: idx * 0.03,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="h-full"
                  >
                    <div className="flex h-full flex-col justify-between gap-4 rounded-xl border-[1.58px] border-line bg-paper p-5 shadow-md transition-all duration-300 hover:[transform:translateY(-.335rem)] hover:border-thread/45 hover:shadow-xl">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] font-medium text-ink-muted uppercase">
                            REQ-{item._id.slice(-4).toUpperCase()}
                          </p>
                          <h2 className="mt-1 truncate text-base font-semibold text-ink">
                            {item.recipientName}
                          </h2>
                        </div>
                        <Badge
                          variant="outline"
                          className="shrink-0 border-thread/30 bg-thread-soft px-2.5 py-1 font-mono text-xs font-semibold text-thread-ink"
                        >
                          {item.bloodGroup}
                        </Badge>
                      </div>

                      <div className="flex flex-col gap-2 text-xs text-ink-muted">
                        <p className="flex items-center gap-2">
                          <MapPin
                            className="size-3.5 shrink-0 text-thread"
                            aria-hidden="true"
                          />
                          <span className="truncate">
                            {item.recipientDistrict}, {item.recipientUpazila}
                          </span>
                        </p>
                        <p className="flex items-center gap-2 font-mono tabular-nums">
                          <Calendar
                            className="size-3.5 shrink-0 text-ink-muted"
                            aria-hidden="true"
                          />
                          <span>
                            {item.donationDate} · {item.donationTime}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-3 border-t border-line pt-3">
                        <span className="inline-flex rounded-[4px] border border-on-warning-container/20 bg-warning-container px-2.5 py-0.5 text-xs font-medium text-on-warning-container">
                          {item.status}
                        </span>

                        <Link
                          href={`/blood-requests/${item._id}`}
                          className="inline-flex h-9 items-center gap-1.5 rounded-md bg-ink px-3.5 text-xs font-medium text-paper transition-opacity hover:opacity-90"
                        >
                          View Details
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {/* Mobile Cards */}
                <div className="flex flex-col gap-3 md:hidden">
                  {items.map((item) => (
                    <MobileRequestCard
                      key={item._id}
                      item={{
                        ...item,
                        requesterId: "",
                        requesterName: "",
                        requesterEmail: "",
                        fullAddress: "",
                        requestMessage: "",
                      }}
                      showView
                    />
                  ))}
                </div>

                {/* Desktop Table */}
                <div className="hidden overflow-hidden rounded-xl border border-line bg-paper md:block">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-left">
                      <thead>
                        <tr className="border-b border-line bg-surface">
                          <th className="px-4 py-3 text-xs font-medium tracking-wider text-ink-muted uppercase">
                            Recipient
                          </th>
                          <th className="px-4 py-3 text-xs font-medium tracking-wider text-ink-muted uppercase">
                            Location
                          </th>
                          <th className="px-4 py-3 text-xs font-medium tracking-wider text-ink-muted uppercase">
                            Date &amp; Time
                          </th>
                          <th className="px-4 py-3 text-xs font-medium tracking-wider text-ink-muted uppercase">
                            Blood Group
                          </th>
                          <th className="px-4 py-3 text-right text-xs font-medium tracking-wider text-ink-muted uppercase">
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {items.map((item) => (
                          <tr key={item._id} className="hover:bg-surface/60">
                            <td className="px-4 py-3.5">
                              <p className="text-sm font-medium text-ink">
                                {item.recipientName}
                              </p>
                              <p className="text-xs text-ink-muted">
                                {item.hospitalName}
                              </p>
                            </td>
                            <td className="px-4 py-3.5 text-sm text-ink-muted">
                              {item.recipientDistrict}, {item.recipientUpazila}
                            </td>
                            <td className="px-4 py-3.5 font-mono text-xs text-ink-muted tabular-nums">
                              {item.donationDate} · {item.donationTime}
                            </td>
                            <td className="px-4 py-3.5">
                              <Badge
                                variant="outline"
                                className="border-thread/30 bg-thread-soft font-mono text-thread-ink"
                              >
                                {item.bloodGroup}
                              </Badge>
                            </td>
                            <td className="px-4 py-3.5 text-right">
                              <Link
                                href={`/blood-requests/${item._id}`}
                                className="inline-flex h-8 items-center gap-1.5 rounded-md bg-ink px-3 text-xs font-medium text-paper hover:opacity-90"
                              >
                                View Details
                                <ArrowRight
                                  className="size-3.5"
                                  aria-hidden="true"
                                />
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-paper px-4 py-3">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => handlePageChange(Math.max(1, page - 1))}
                  className="h-8 rounded-[4px] border border-line bg-surface px-3 text-xs font-medium text-ink hover:border-ink disabled:pointer-events-none disabled:opacity-50"
                >
                  Previous
                </button>

                <div className="flex flex-wrap items-center gap-1.5">
                  {Array.from({ length: totalPages }).map((_, idx) => {
                    const num = idx + 1;
                    const current = num === page;
                    return (
                      <button
                        key={num}
                        type="button"
                        onClick={() => handlePageChange(num)}
                        className={cn(
                          "h-8 min-w-8 rounded-[4px] border px-2.5 font-mono text-xs font-medium tabular-nums transition-colors",
                          current
                            ? "border-thread bg-thread text-on-thread"
                            : "border-line bg-surface text-ink hover:border-ink"
                        )}
                      >
                        {num}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() =>
                    handlePageChange(Math.min(totalPages, page + 1))
                  }
                  className="h-8 rounded-[4px] border border-line bg-surface px-3 text-xs font-medium text-ink hover:border-ink disabled:pointer-events-none disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </section>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
