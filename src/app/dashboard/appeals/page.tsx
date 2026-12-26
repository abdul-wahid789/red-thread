"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Droplet,
  Loader2,
  MapPin,
  Search,
  ShieldAlert,
  UserCheck,
  X,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { normalizeDashboardRole } from "@/components/dashboard/DashboardShell";
import { RequestsTableSkeleton } from "@/components/dashboard/RequestsTableSkeleton";
import { notify } from "@/components/toast";
import { Badge } from "@/components/ui/badge";
import {
  listUnblockAppeals,
  reviewUnblockAppeal,
  type AppealStatus,
  type PaginatedAppeals,
  type UnblockAppeal,
} from "@/lib/api/appeals";
import { useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

type StatusFilter = "all" | AppealStatus;
const PAGE_LIMIT = 8;

const STATUS_TABS: { key: StatusFilter; label: string }[] = [
  { key: "pending", label: "Pending" },
  { key: "approved", label: "Approved" },
  { key: "rejected", label: "Rejected" },
  { key: "all", label: "All" },
];

function formatDateTime(iso: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function AdminAppealsPage() {
  const { data: session } = useSession();
  const role = normalizeDashboardRole(
    (session?.user as { role?: string } | undefined)?.role
  );
  const isAdmin = role === "admin";

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("pending");
  const [searchInput, setSearchInput] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [result, setResult] = useState<PaginatedAppeals | null>(null);
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  const [reviewTarget, setReviewTarget] = useState<{
    appeal: UnblockAppeal;
    decision: "approve" | "reject";
  } | null>(null);
  const [adminNote, setAdminNote] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    if (!isAdmin) return;
    let active = true;

    listUnblockAppeals({
      status: statusFilter,
      q: debouncedSearch || undefined,
      page,
      limit: PAGE_LIMIT,
    })
      .then((data) => {
        if (!active) return;
        setResult(data);
      })
      .catch((err) => {
        if (!active) return;
        notify.error(
          err instanceof Error ? err.message : "Failed to load unblock appeals."
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [isAdmin, statusFilter, debouncedSearch, page, reloadKey]);

  const openReviewModal = (
    appeal: UnblockAppeal,
    decision: "approve" | "reject"
  ) => {
    setReviewTarget({ appeal, decision });
    setAdminNote("");
  };

  const handleConfirmReview = async (e: FormEvent) => {
    e.preventDefault();
    if (!reviewTarget) return;

    setSubmittingReview(true);
    try {
      await reviewUnblockAppeal(reviewTarget.appeal.id, {
        decision: reviewTarget.decision,
        adminNote: adminNote.trim() || undefined,
      });

      notify.success(
        reviewTarget.decision === "approve"
          ? `${reviewTarget.appeal.userName} unblocked`
          : "Appeal rejected",
        reviewTarget.decision === "approve"
          ? "The user's account has been restored to active status."
          : "The account remains blocked."
      );

      setReviewTarget(null);
      setAdminNote("");
      setLoading(true);
      setReloadKey((k) => k + 1);
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Failed to process appeal."
      );
    } finally {
      setSubmittingReview(false);
    }
  };

  if (!isAdmin) {
    return (
      <div className="rounded-xl border border-line bg-paper p-8 text-center">
        <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-thread-soft text-thread">
          <ShieldAlert className="size-6" aria-hidden="true" />
        </span>
        <h1 className="mt-4 text-lg font-semibold text-ink">
          Administrator Access Only
        </h1>
        <p className="mt-1.5 text-sm text-ink-muted">
          Only administrators can review and resolve blocked user appeals.
        </p>
        <Link
          href="/dashboard"
          className="mt-5 inline-flex h-9 items-center rounded-md bg-thread px-4 text-sm font-medium text-on-thread hover:bg-thread-deep"
        >
          Back to Overview
        </Link>
      </div>
    );
  }

  const counts = result?.counts ?? {
    all: 0,
    pending: 0,
    approved: 0,
    rejected: 0,
  };
  const items = result?.items ?? [];
  const totalPages = result?.totalPages ?? 1;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col gap-6"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-semibold tracking-tight text-ink">
              Unblock Appeals
            </h1>
            {counts.pending > 0 && (
              <Badge className="border-amber-500/30 bg-amber-500/15 text-amber-700 dark:text-amber-300">
                {counts.pending} Pending
              </Badge>
            )}
          </div>
          <p className="mt-1 text-sm text-ink-muted">
            Review appeal requests from blocked users and restore or uphold
            account restrictions.
          </p>
        </div>

        <Link
          href="/dashboard/all-users"
          className="inline-flex h-9 items-center gap-2 self-start rounded-lg border border-line bg-paper px-3.5 text-xs font-medium text-ink transition-colors hover:bg-surface sm:self-auto"
        >
          Manage All Users
        </Link>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-line bg-paper p-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-1.5">
          {STATUS_TABS.map((tab) => {
            const active = statusFilter === tab.key;
            const tabCount = counts[tab.key];
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setStatusFilter(tab.key);
                  setPage(1);
                }}
                className={cn(
                  "inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors",
                  active
                    ? "bg-thread text-on-thread shadow-xs"
                    : "text-ink-muted hover:bg-surface hover:text-ink"
                )}
              >
                <span>{tab.label}</span>
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0.5 font-mono text-[10px] tabular-nums",
                    active
                      ? "bg-white/20 text-white"
                      : "bg-surface text-ink-muted"
                  )}
                >
                  {tabCount}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search name, email, or reason..."
            className="h-9 w-full rounded-lg border border-line bg-surface pr-8 pl-9 text-xs text-ink placeholder:text-ink-muted/70 focus:border-ink focus:bg-paper focus:outline-none"
          />
          {searchInput && (
            <button
              type="button"
              onClick={() => setSearchInput("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-ink-muted hover:text-ink"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <RequestsTableSkeleton />
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-line bg-paper px-6 py-14 text-center">
          <span className="inline-flex size-11 items-center justify-center rounded-full bg-surface text-ink-muted">
            <ShieldAlert className="size-5" aria-hidden="true" />
          </span>
          <h2 className="mt-3 text-sm font-semibold text-ink">
            No {statusFilter === "all" ? "" : `${statusFilter} `}appeals found
          </h2>
          <p className="mt-1 max-w-sm text-xs text-ink-muted">
            {debouncedSearch
              ? "No unblock appeals match your search query."
              : "When a blocked user submits an unblock appeal from their dashboard, it will appear here for review."}
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {items.map((appeal) => (
            <article
              key={appeal.id}
              className="rounded-xl border border-line bg-paper p-5 shadow-xs transition-colors hover:border-ink/20"
            >
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                {/* User & Meta */}
                <div className="flex items-start gap-3.5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-thread-soft text-xs font-semibold text-thread">
                    {getInitials(appeal.userName) || "U"}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-sm font-semibold text-ink">
                        {appeal.userName}
                      </h2>
                      {appeal.userBloodGroup && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-thread-soft px-2 py-0.5 text-[11px] font-semibold text-thread">
                          <Droplet className="size-3" aria-hidden="true" />
                          {appeal.userBloodGroup}
                        </span>
                      )}
                      {appeal.status === "pending" && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                          <Clock className="size-3" aria-hidden="true" />
                          Pending Review
                        </span>
                      )}
                      {appeal.status === "approved" && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                          <CheckCircle2 className="size-3" aria-hidden="true" />
                          Approved · Unblocked
                        </span>
                      )}
                      {appeal.status === "rejected" && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-red-500/30 bg-red-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-red-700 dark:text-red-300">
                          <XCircle className="size-3" aria-hidden="true" />
                          Rejected
                        </span>
                      )}
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
                      <span>{appeal.userEmail}</span>
                      {appeal.userDistrict && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="size-3" aria-hidden="true" />
                          {appeal.userDistrict}
                        </span>
                      )}
                      <span>Submitted {formatDateTime(appeal.createdAt)}</span>
                    </div>
                  </div>
                </div>

                {/* Action buttons for pending */}
                {appeal.status === "pending" && (
                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openReviewModal(appeal, "approve")}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-emerald-600 px-3 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
                    >
                      <UserCheck className="size-3.5" aria-hidden="true" />
                      Approve &amp; Unblock
                    </button>
                    <button
                      type="button"
                      onClick={() => openReviewModal(appeal, "reject")}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3 text-xs font-semibold text-red-700 transition-colors hover:bg-red-500/20 dark:text-red-300"
                    >
                      <XCircle className="size-3.5" aria-hidden="true" />
                      Reject
                    </button>
                  </div>
                )}
              </div>

              {/* Reason & Explanation */}
              <div className="mt-4 rounded-lg border border-line bg-surface p-3.5">
                <p className="text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                  Reason: <span className="text-ink">{appeal.reason}</span>
                </p>
                <p className="mt-1.5 text-sm leading-relaxed whitespace-pre-wrap text-ink">
                  {appeal.explanation}
                </p>
              </div>

              {/* Review Audit Footer */}
              {appeal.status !== "pending" && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                  <span>
                    Reviewed by{" "}
                    <strong className="text-ink">
                      {appeal.reviewedByName || "Admin"}
                    </strong>{" "}
                    on {formatDateTime(appeal.reviewedAt)}
                  </span>
                  {appeal.adminNote && (
                    <span className="rounded-md bg-surface px-2.5 py-1 text-ink">
                      Note: {appeal.adminNote}
                    </span>
                  )}
                </div>
              )}
            </article>
          ))}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between rounded-xl border border-line bg-paper px-4 py-3 text-xs text-ink-muted">
              <span>
                Page <strong className="text-ink">{page}</strong> of{" "}
                <strong className="text-ink">{totalPages}</strong> (
                {result?.total ?? 0} total)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="h-8 rounded-lg border border-line bg-surface px-3 font-medium text-ink transition-colors hover:bg-paper disabled:opacity-40"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="h-8 rounded-lg border border-line bg-surface px-3 font-medium text-ink transition-colors hover:bg-paper disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Review Confirmation Modal */}
      {reviewTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-appeal-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-line bg-paper p-6 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="review-appeal-title"
                  className="text-base font-semibold text-ink"
                >
                  {reviewTarget.decision === "approve"
                    ? "Approve Appeal & Unblock User"
                    : "Reject Unblock Appeal"}
                </h2>
                <p className="mt-1 text-xs text-ink-muted">
                  {reviewTarget.appeal.userName} (
                  {reviewTarget.appeal.userEmail})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReviewTarget(null)}
                className="rounded-md p-1 text-ink-muted hover:bg-surface hover:text-ink"
                aria-label="Close modal"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleConfirmReview} className="mt-4 flex flex-col gap-4">
              <div className="rounded-lg border border-line bg-surface p-3 text-xs text-ink-muted">
                {reviewTarget.decision === "approve"
                  ? "Approving this appeal will immediately set the user's account status back to active and restore full dashboard access."
                  : "Rejecting this appeal will keep the user's account blocked. They will see your admin note if provided."}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="admin-appeal-note"
                  className="text-xs font-medium text-ink"
                >
                  Admin Note (optional)
                </label>
                <textarea
                  id="admin-appeal-note"
                  rows={3}
                  maxLength={300}
                  value={adminNote}
                  onChange={(e) => setAdminNote(e.target.value)}
                  placeholder={
                    reviewTarget.decision === "approve"
                      ? "e.g., Hospital verification confirmed. Account restored."
                      : "e.g., Missing hospital slip verification."
                  }
                  className="w-full rounded-lg border border-line bg-surface p-2.5 text-xs text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-paper focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2">
                <button
                  type="button"
                  disabled={submittingReview}
                  onClick={() => setReviewTarget(null)}
                  className="h-9 rounded-lg border border-line bg-surface px-3.5 text-xs font-medium text-ink hover:bg-paper"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingReview}
                  className={cn(
                    "inline-flex h-9 items-center gap-1.5 rounded-lg px-4 text-xs font-semibold text-white transition-colors disabled:opacity-50",
                    reviewTarget.decision === "approve"
                      ? "bg-emerald-600 hover:bg-emerald-700"
                      : "bg-red-600 hover:bg-red-700"
                  )}
                >
                  {submittingReview && (
                    <Loader2 className="size-3.5 animate-spin" />
                  )}
                  {reviewTarget.decision === "approve"
                    ? "Confirm Unblock"
                    : "Confirm Reject"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </motion.div>
  );
}
