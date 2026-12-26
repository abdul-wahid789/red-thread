"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  Droplet,
  Eye,
  MoreHorizontal,
  Pencil,
  Plus,
  Trash2,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { MobileRequestCard } from "@/components/dashboard/MobileRequestCard";
import { RequestsTableSkeleton } from "@/components/dashboard/RequestsTableSkeleton";
import { notify } from "@/components/toast";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  deleteDonationRequest,
  updateDonationRequestStatus,
  type DonationRequestItem,
  type DonationStatus,
} from "@/lib/api/dashboard";
import {
  getMyDonationRequests,
  type PaginatedDonationRequests,
} from "@/lib/api/donation-requests";
import { cn } from "@/lib/utils";

type StatusFilter = "all" | DonationStatus;

const filterOptions: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "pending" },
  { value: "inprogress", label: "inprogress" },
  { value: "done", label: "done" },
  { value: "canceled", label: "canceled" },
];

const statusBadgeClass: Record<string, string> = {
  pending:
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  inprogress:
    "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  done: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  canceled: "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300",
};

const PAGE_LIMIT = 8;

export default function MyDonationRequestsPage() {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [page, setPage] = useState(1);
  const [result, setResult] = useState<PaginatedDonationRequests | null>(null);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    getMyDonationRequests({
      status: statusFilter,
      page,
      limit: PAGE_LIMIT,
    })
      .then((data) => {
        if (!cancelled) {
          setResult(data);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          notify.error(
            err instanceof Error
              ? err.message
              : "Failed to load your donation requests."
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [statusFilter, page]);

  const handleFilterChange = (nextFilter: StatusFilter) => {
    setLoading(true);
    setStatusFilter(nextFilter);
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    setLoading(true);
    setPage(nextPage);
  };

  const handleStatusChange = async (
    id: string,
    status: "inprogress" | "done" | "canceled"
  ) => {
    setBusyId(id);
    try {
      const updated = await updateDonationRequestStatus(id, status);
      setResult((prev) =>
        prev
          ? {
              ...prev,
              items: prev.items.map((item: DonationRequestItem) =>
                item._id === id ? updated : item
              ),
            }
          : prev
      );
      notify.success(`Request marked as ${status}.`);
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Failed to update status."
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!confirmDeleteId) return;
    setBusyId(confirmDeleteId);
    try {
      await deleteDonationRequest(confirmDeleteId);
      notify.success("Donation request deleted.");
      setConfirmDeleteId(null);
      setLoading(true);
      const refreshed = await getMyDonationRequests({
        status: statusFilter,
        page,
        limit: PAGE_LIMIT,
      });
      setResult(refreshed);
      setLoading(false);
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Failed to delete request."
      );
    } finally {
      setBusyId(null);
    }
  };

  const items = result?.items ?? [];
  const totalPages = result?.totalPages ?? 1;
  const total = result?.total ?? 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-6"
    >
      {/* Header + Status Filters */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-[-0.025em] text-ink">
            My Donation Requests
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Filter your donation requests by status or paginate through your
            records.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {filterOptions.map((option) => {
            const active = statusFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleFilterChange(option.value)}
                className={cn(
                  "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-thread/40 bg-thread-soft text-thread-ink"
                    : "border-line bg-paper text-ink-muted hover:text-ink"
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Table / Loading / Empty State */}
      {loading ? (
        <RequestsTableSkeleton />
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-line bg-paper p-10 text-center">
          <span className="inline-flex size-11 items-center justify-center rounded-full bg-thread-soft text-thread">
            <Droplet className="size-5" aria-hidden="true" />
          </span>
          <h2 className="text-base font-semibold text-ink">
            {statusFilter === "all"
              ? "No donation requests yet"
              : `No ${statusFilter} requests found`}
          </h2>
          <p className="max-w-sm text-sm text-ink-muted">
            {statusFilter === "all"
              ? "Create your first blood donation request to connect with eligible donors nearby."
              : "Try switching the status filter above or create a new request."}
          </p>
          <Link
            href="/dashboard/create-donation-request"
            className="mt-2 inline-flex h-10 items-center gap-2 rounded-md bg-thread px-4 text-sm font-medium text-on-thread transition-colors hover:bg-thread-deep"
          >
            <Plus className="size-4" aria-hidden="true" />
            Create Donation Request
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-paper px-4 py-3">
            <span className="text-sm font-medium text-ink">
              Showing {items.length} of {total} requests
            </span>
            <span className="font-mono text-xs text-ink-muted tabular-nums">
              Page {page} of {totalPages}
            </span>
          </div>

          {/* Mobile Stacked Cards */}
          <div className="flex flex-col gap-3 md:hidden">
            {items.map((item) => (
              <MobileRequestCard
                key={item._id}
                item={item}
                busy={busyId === item._id}
                showView
                showEdit
                showDelete
                onStatusChange={handleStatusChange}
                onDelete={(id) => setConfirmDeleteId(id)}
              />
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-hidden rounded-lg border border-line bg-paper md:block">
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
                    Group
                  </th>
                  <th className="px-4 py-3 text-xs font-medium tracking-wider text-ink-muted uppercase">
                    Status
                  </th>
                  <th className="px-4 py-3 text-xs font-medium tracking-wider text-ink-muted uppercase">
                    Donor Info
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-medium tracking-wider text-ink-muted uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {items.map((item) => {
                  const isBusy = busyId === item._id;

                  return (
                    <tr
                      key={item._id}
                      className="transition-colors hover:bg-surface/60"
                    >
                      <td className="px-4 py-3.5 text-sm font-medium text-ink">
                        {item.recipientName}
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
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                            statusBadgeClass[item.status] ??
                            statusBadgeClass.pending
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-ink-muted">
                        {item.status === "inprogress" && item.donorName ? (
                          item.donorId || item.donorEmail ? (
                            <Link
                              href={`/dashboard/donors?${new URLSearchParams({
                                ...(item.donorId ? { id: item.donorId } : {}),
                                ...(item.donorEmail
                                  ? { email: item.donorEmail }
                                  : {}),
                              }).toString()}`}
                              className="group inline-block rounded-md p-1 -m-1 transition-colors hover:bg-surface"
                            >
                              <p className="font-medium text-ink group-hover:text-thread group-hover:underline">
                                {item.donorName}
                              </p>
                              <p className="font-mono">{item.donorEmail}</p>
                            </Link>
                          ) : (
                            <div>
                              <p className="font-medium text-ink">
                                {item.donorName}
                              </p>
                              <p className="font-mono">{item.donorEmail}</p>
                            </div>
                          )
                        ) : item.status === "done" ? (
                          "Completed"
                        ) : item.status === "canceled" ? (
                          "Canceled"
                        ) : (
                          "Awaiting donor"
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-1.5 whitespace-nowrap">
                          {item.status === "inprogress" && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                handleStatusChange(item._id, "done")
                              }
                              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-emerald-600 px-3 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-emerald-700 disabled:opacity-50"
                            >
                              <Check className="size-3.5" aria-hidden="true" />
                              Done
                            </button>
                          )}

                          <Link
                            href={`/dashboard/donation-requests/${item._id}`}
                            title="View details"
                            aria-label="View details"
                            className="inline-flex size-8 items-center justify-center rounded-md border border-line bg-surface text-ink-muted transition-colors hover:border-ink hover:text-ink"
                          >
                            <Eye className="size-4" aria-hidden="true" />
                          </Link>

                          <DropdownMenu>
                            <DropdownMenuTrigger
                              aria-label="More actions"
                              disabled={isBusy}
                              className="inline-flex size-8 items-center justify-center rounded-md border border-line bg-surface text-ink-muted transition-colors hover:border-ink hover:text-ink disabled:opacity-50"
                            >
                              <MoreHorizontal className="size-4" aria-hidden="true" />
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-44">
                              <DropdownMenuItem
                                render={
                                  <Link
                                    href={`/dashboard/donation-requests/${item._id}`}
                                  />
                                }
                              >
                                <Eye className="size-4 text-ink-muted" />
                                View details
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                render={
                                  <Link
                                    href={`/dashboard/edit-donation-request/${item._id}`}
                                  />
                                }
                              >
                                <Pencil className="size-4 text-ink-muted" />
                                Edit request
                              </DropdownMenuItem>
                              {item.status === "inprogress" && (
                                <DropdownMenuItem
                                  onClick={() =>
                                    handleStatusChange(item._id, "canceled")
                                  }
                                  className="text-amber-700 dark:text-amber-300"
                                >
                                  <XCircle className="size-4" />
                                  Cancel match
                                </DropdownMenuItem>
                              )}
                              <DropdownMenuSeparator />
                              <DropdownMenuItem
                                onClick={() => setConfirmDeleteId(item._id)}
                                className="text-thread focus:text-thread"
                              >
                                <Trash2 className="size-4" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-paper px-4 py-3">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => handlePageChange(Math.max(1, page - 1))}
                className="h-8 rounded-[4px] border border-line bg-paper px-3 text-xs font-medium text-ink hover:border-ink disabled:pointer-events-none disabled:opacity-50"
              >
                Prev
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
                          : "border-line bg-paper text-ink hover:border-ink"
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
                onClick={() => handlePageChange(Math.min(totalPages, page + 1))}
                className="h-8 rounded-[4px] border border-line bg-paper px-3 text-xs font-medium text-ink hover:border-ink disabled:pointer-events-none disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDeleteId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-xs"
          onClick={() => setConfirmDeleteId(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="my-req-delete-title"
            className="flex w-full max-w-md flex-col gap-4 rounded-xl border border-line bg-paper p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-thread-soft text-thread">
                <Trash2 className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h3
                  id="my-req-delete-title"
                  className="text-base font-semibold text-ink"
                >
                  Delete donation request?
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  This will permanently remove the selected donation request.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDeleteId(null)}
                className="h-9 rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-paper"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={busyId !== null}
                onClick={handleConfirmDelete}
                className="h-9 rounded-md bg-thread px-4 text-sm font-medium text-on-thread hover:bg-thread-deep disabled:opacity-50"
              >
                {busyId ? "Deleting..." : "Delete Request"}
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
