"use client";

import Link from "next/link";
import { MoreHorizontal, Pencil, Eye, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { DonationRequestItem } from "@/lib/api/dashboard";

const statusBadgeClass: Record<string, string> = {
  pending:
    "border-on-warning-container/20 bg-warning-container text-on-warning-container",
  inprogress: "border-ink/20 bg-surface text-ink",
  done: "border-success/30 bg-success/10 text-success",
  canceled: "border-thread/30 bg-thread-soft text-thread-ink",
};

interface MobileRequestCardProps {
  item: DonationRequestItem;
  busy?: boolean;
  allowMarkInProgress?: boolean;
  showView?: boolean;
  showEdit?: boolean;
  showDelete?: boolean;
  onStatusChange?: (
    id: string,
    status: "inprogress" | "done" | "canceled"
  ) => void;
  onDelete?: (id: string) => void;
}

export function MobileRequestCard({
  item,
  busy = false,
  allowMarkInProgress = false,
  showView = true,
  showEdit = false,
  showDelete = false,
  onStatusChange,
  onDelete,
}: MobileRequestCardProps) {
  const hasSecondaryActions = showView || showEdit || showDelete;

  return (
    <article className="flex flex-col gap-3.5 rounded-lg border border-line bg-paper p-4">
      {/* Top Row: Recipient + Hospital & Badges */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink">
            {item.recipientName}
          </p>
          <p className="truncate text-xs text-ink-muted">{item.hospitalName}</p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <Badge
            variant="outline"
            className="border-thread/30 bg-thread-soft font-mono text-thread-ink"
          >
            {item.bloodGroup}
          </Badge>
          <span
            className={`inline-flex rounded-[4px] border px-2 py-0.5 text-xs font-medium ${
              statusBadgeClass[item.status] ?? statusBadgeClass.pending
            }`}
          >
            {item.status}
          </span>
        </div>
      </div>

      {/* Middle 2-Column Metadata */}
      <div className="grid grid-cols-2 gap-3 border-y border-line py-3 text-xs">
        <div>
          <p className="text-ink-muted">Location</p>
          <p className="mt-0.5 font-medium text-ink">
            {item.recipientDistrict}, {item.recipientUpazila}
          </p>
        </div>
        <div>
          <p className="text-ink-muted">Date &amp; Time</p>
          <p className="mt-0.5 font-mono font-medium text-ink tabular-nums">
            {item.donationDate} · {item.donationTime}
          </p>
        </div>

        {item.donorName && (
          <div className="col-span-2">
            <p className="text-ink-muted">Assigned Donor</p>
            {item.donorId || item.donorEmail ? (
              <Link
                href={`/dashboard/donors?${new URLSearchParams({
                  ...(item.donorId ? { id: item.donorId } : {}),
                  ...(item.donorEmail ? { email: item.donorEmail } : {}),
                }).toString()}`}
                className="mt-0.5 inline-block font-medium text-ink hover:text-thread hover:underline"
              >
                {item.donorName}{" "}
                <span className="font-mono font-normal text-ink-muted">
                  ({item.donorPhone || item.donorEmail})
                </span>
              </Link>
            ) : (
              <p className="mt-0.5 font-medium text-ink">
                {item.donorName}{" "}
                {item.donorEmail && (
                  <span className="font-mono font-normal text-ink-muted">
                    ({item.donorEmail})
                  </span>
                )}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Bottom Actions */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {allowMarkInProgress &&
            item.status === "pending" &&
            onStatusChange && (
              <button
                type="button"
                disabled={busy}
                onClick={() => onStatusChange(item._id, "inprogress")}
                className="h-8 rounded-md border border-line bg-surface px-3 text-xs font-medium text-ink hover:border-ink disabled:opacity-50"
              >
                Mark In Progress
              </button>
            )}

          {item.status === "inprogress" && onStatusChange && (
            <>
              <button
                type="button"
                disabled={busy}
                onClick={() => onStatusChange(item._id, "done")}
                className="h-8 rounded-md bg-success px-3 text-xs font-medium text-white hover:opacity-90 disabled:opacity-50"
              >
                Done
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => onStatusChange(item._id, "canceled")}
                className="h-8 rounded-md border border-thread/30 bg-thread-soft px-3 text-xs font-medium text-thread-ink hover:bg-thread hover:text-white disabled:opacity-50"
              >
                Cancel
              </button>
            </>
          )}

          {!allowMarkInProgress && item.status === "pending" && (
            <span className="text-xs text-ink-muted">Awaiting donor</span>
          )}
          {(item.status === "done" || item.status === "canceled") && (
            <span className="text-xs text-ink-muted">Closed</span>
          )}
        </div>

        {hasSecondaryActions && (
          <DropdownMenu>
            <DropdownMenuTrigger
              disabled={busy}
              aria-label={`Actions for ${item.recipientName}`}
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-ink-muted hover:border-ink hover:text-ink disabled:opacity-50"
            >
              <MoreHorizontal className="size-4" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              {showView && (
                <DropdownMenuItem
                  render={<Link href={`/dashboard/donation-requests/${item._id}`} />}
                >
                  <Eye className="size-4 text-ink-muted" aria-hidden="true" />
                  View Details
                </DropdownMenuItem>
              )}
              {showEdit && (
                <DropdownMenuItem
                  render={
                    <Link
                      href={`/dashboard/edit-donation-request/${item._id}`}
                    />
                  }
                >
                  <Pencil
                    className="size-4 text-ink-muted"
                    aria-hidden="true"
                  />
                  Edit Request
                </DropdownMenuItem>
              )}
              {showDelete && onDelete && (
                <>
                  {(showView || showEdit) && <DropdownMenuSeparator />}
                  <DropdownMenuItem
                    variant="destructive"
                    onClick={() => onDelete(item._id)}
                  >
                    <Trash2 className="size-4" aria-hidden="true" />
                    Delete
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </article>
  );
}
