"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Trash2 } from "lucide-react";
import { notify } from "@/components/toast";
import { Badge } from "@/components/ui/badge";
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
    "border-on-warning-container/20 bg-warning-container text-on-warning-container",
  inprogress: "border-ink/20 bg-surface text-ink",
  done: "border-success/30 bg-success/10 text-success",
  canceled: "border-thread/30 bg-thread-soft text-thread-ink",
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
                        className={`inline-flex rounded-[4px] border px-2 py-0.5 text-xs font-medium ${
                          statusBadgeClass[item.status] ?? statusBadgeClass.pending
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-ink-muted">
                      {item.status === "inprogress" && item.donorName ? (
                        <div>
                          <p className="font-medium text-ink">
                            {item.donorName}
                          </p>
                          <p className="font-mono">{item.donorEmail}</p>
                        </div>
                      ) : item.status === "done" ? (
                        "Completed"
                      ) : item.status === "canceled" ? (
                        "Canceled"
                      ) : (
                        "Awaiting donor"
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                        {item.status === "inprogress" && (
                          <>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                handleStatusChange(item._id, "done")
                              }
                              className="rounded-[4px] bg-success px-2.5 py-1 text-xs font-medium text-white hover:opacity-90 disabled:opacity-50"
                            >
                              Done
                            </button>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                handleStatusChange(item._id, "canceled")
                              }
                              className="rounded-[4px] border border-thread/30 bg-thread-soft px-2.5 py-1 text-xs font-medium text-thread-ink hover:bg-thread hover:text-white disabled:opacity-50"
                            >
                              Cancel
                            </button>
                          </>
                        )}
                        <Link
                          href={`/dashboard/donation-requests/${item._id}`}
                          className="rounded-[4px] border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink hover:border-ink"
                        >
                          View
                        </Link>
                        <Link
                          href={`/dashboard/edit-donation-request/${item._id}`}
                          className="rounded-[4px] border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink hover:border-ink"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setConfirmDeleteId(item._id)}
                          className="rounded-[4px] border border-line bg-surface px-2.5 py-1 text-xs font-medium text-thread hover:border-thread disabled:opacity-50"
                        >
                          Delete
                        </button>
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
