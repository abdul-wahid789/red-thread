"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Eye,
  MoreHorizontal,
  Pencil,
  Trash2,
  XCircle,
} from "lucide-react";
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
} from "@/lib/api/dashboard";
import { MobileRequestCard } from "./MobileRequestCard";

interface RecentRequestsTableProps {
  requests: DonationRequestItem[];
  onRequestsChange: (next: DonationRequestItem[]) => void;
  title?: string;
  subtitle?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
}

const statusBadgeClass: Record<string, string> = {
  pending:
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  inprogress:
    "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  done: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  canceled: "border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300",
};

export function RecentRequestsTable({
  requests,
  onRequestsChange,
  title = "Recent Donation Requests",
  subtitle = "Your 3 most recent requests. Mark in-progress matches Done or Canceled.",
  viewAllHref = "/dashboard/my-donation-requests",
  viewAllLabel = "View My All Request",
}: RecentRequestsTableProps) {
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  if (requests.length === 0) {
    return null;
  }

  const handleStatusChange = async (
    id: string,
    status: "inprogress" | "done" | "canceled"
  ) => {
    setBusyId(id);
    try {
      const updated = await updateDonationRequestStatus(id, status);
      onRequestsChange(
        requests.map((item) => (item._id === id ? updated : item))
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
      onRequestsChange(
        requests.filter((item) => item._id !== confirmDeleteId)
      );
      notify.success("Donation request deleted.");
      setConfirmDeleteId(null);
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Failed to delete request."
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <>
      <div className="flex flex-col overflow-hidden rounded-lg border border-line bg-paper">
        <div className="flex flex-col justify-between gap-3 border-b border-line p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-[17px] leading-[1.3] font-semibold tracking-[-0.02em] text-ink">
              {title}
            </h2>
            <p className="text-xs leading-[1.4] font-medium text-ink-muted">
              {subtitle}
            </p>
          </div>
          <span className="self-start rounded-[4px] border border-line bg-surface px-2.5 py-1 font-mono text-xs font-medium text-ink tabular-nums sm:self-center">
            Showing {requests.length}
          </span>
        </div>

        {/* Mobile Stacked Cards */}
        <div className="flex flex-col gap-3 p-4 md:hidden">
          {requests.map((item) => (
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
        <div className="hidden overflow-x-auto md:block">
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
              {requests.map((item) => {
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
                          statusBadgeClass[item.status] ?? statusBadgeClass.pending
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

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface p-4">
          <p className="text-xs font-medium text-ink-muted">
            Need to filter or paginate older requests?
          </p>
          <Link
            href={viewAllHref}
            className="inline-flex h-9 items-center gap-2 rounded-md bg-ink px-4 text-sm font-medium text-paper transition-colors hover:opacity-90"
          >
            {viewAllLabel}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {confirmDeleteId && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-xs"
          onClick={() => setConfirmDeleteId(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-request-title"
            className="flex w-full max-w-md flex-col gap-4 rounded-xl border border-line bg-paper p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-thread-soft text-thread">
                <Trash2 className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h3
                  id="delete-request-title"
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
    </>
  );
}
