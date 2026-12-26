"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  Droplet,
  Eye,
  MoreHorizontal,
  Pencil,
  Play,
  ShieldAlert,
  Trash2,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { normalizeDashboardRole } from "@/components/dashboard/DashboardShell";
import { MobileRequestCard } from "@/components/dashboard/MobileRequestCard";
import { RecordDonorModal } from "@/components/dashboard/RecordDonorModal";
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
  type StaffDonorInfoInput,
} from "@/lib/api/dashboard";
import {
  getAllDonationRequests,
  type PaginatedDonationRequests,
} from "@/lib/api/donation-requests";
import { useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

type StatusFilter = "all" | DonationStatus;

const filterOptions: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "inprogress", label: "In Progress" },
  { value: "done", label: "Done" },
  { value: "canceled", label: "Canceled" },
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

export default function AllBloodDonationRequestsPage() {
  const { data: session } = useSession();
  const role = normalizeDashboardRole(
    (session?.user as { role?: string } | undefined)?.role
  );
  const isStaff = role === "volunteer" || role === "admin";
  const isAdmin = role === "admin";

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [page, setPage] = useState(1);
  const [result, setResult] = useState<PaginatedDonationRequests | null>(null);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [donorModalItem, setDonorModalItem] =
    useState<DonationRequestItem | null>(null);

  useEffect(() => {
    if (!isStaff) return;
    let cancelled = false;

    getAllDonationRequests({
      status: statusFilter,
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
              : "Failed to load blood donation requests."
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isStaff, statusFilter, page]);

  if (!isStaff) {
    return (
      <div className="flex max-w-lg flex-col items-start gap-4 rounded-lg border border-thread/30 bg-paper p-6">
        <span className="inline-flex size-10 items-center justify-center rounded-md bg-thread-soft text-thread">
          <ShieldAlert className="size-5" aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-lg font-semibold text-ink">Access Restricted</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Only volunteers and administrators can view all blood donation
            requests.
          </p>
        </div>
        <Link
          href="/dashboard"
          className="inline-flex h-9 items-center rounded-md bg-ink px-4 text-sm font-medium text-paper hover:opacity-90"
        >
          Back to Overview
        </Link>
      </div>
    );
  }

  const handleFilterChange = (nextFilter: StatusFilter) => {
    setLoading(true);
    setStatusFilter(nextFilter);
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    setLoading(true);
    setPage(nextPage);
  };

  const handleStatusUpdate = async (
    id: string,
    nextStatus: "inprogress" | "done" | "canceled",
    donorInfo?: StaffDonorInfoInput
  ) => {
    setBusyId(id);
    try {
      const updated = await updateDonationRequestStatus(
        id,
        nextStatus,
        donorInfo
      );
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
      setDonorModalItem(null);
      notify.success(`Request status updated to ${nextStatus}.`);
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Failed to update status."
      );
    } finally {
      setBusyId(null);
    }
  };

  const handleMarkDoneClick = (item: DonationRequestItem) => {
    if (!item.donorName) {
      setDonorModalItem(item);
      return;
    }
    void handleStatusUpdate(item._id, "done");
  };

  const handleAdminDelete = async (id: string) => {
    setBusyId(id);
    try {
      await deleteDonationRequest(id);
      notify.success("Donation request deleted.");
      setLoading(true);
      const refreshed = await getAllDonationRequests({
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
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-[-0.025em] text-ink">
            All Blood Donation Requests
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            {isAdmin
              ? "Manage all blood donation requests across the network."
              : "Filter network-wide requests and update donation statuses. Edit and delete are restricted to Admin."}
          </p>
        </div>

        {!isAdmin && (
          <Badge variant="secondary" className="px-3 py-1 text-xs">
            Status-Update Only Mode
          </Badge>
        )}
      </div>

      {/* Status Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-paper p-4">
        <div className="flex flex-wrap items-center gap-2">
          {filterOptions.map((option) => {
            const active = statusFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleFilterChange(option.value)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-thread/40 bg-thread-soft text-thread-ink"
                    : "border-line bg-surface text-ink-muted hover:text-ink"
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-xs text-ink-muted tabular-nums">
          {total} total requests
        </span>
      </div>

      {/* Table */}
      {loading ? (
        <RequestsTableSkeleton />
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-line bg-paper p-10 text-center">
          <Droplet className="size-8 text-ink-muted" aria-hidden="true" />
          <h2 className="text-base font-semibold text-ink">
            No matching requests
          </h2>
          <p className="text-sm text-ink-muted">
            Try switching the status filter above.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {/* Mobile Stacked Cards */}
          <div className="flex flex-col gap-3 md:hidden">
            {items.map((item) => (
              <MobileRequestCard
                key={item._id}
                item={item}
                busy={busyId === item._id}
                allowMarkInProgress
                showView
                showEdit={isAdmin}
                showDelete={isAdmin}
                onStatusChange={handleStatusUpdate}
                onDelete={handleAdminDelete}
              />
            ))}
          </div>

          {/* Desktop Table */}
          <div className="hidden flex-col overflow-hidden rounded-lg border border-line bg-paper md:flex">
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
                  <th className="px-4 py-3 text-xs font-medium tracking-wider text-ink-muted uppercase">
                    Status
                  </th>
                  <th className="px-4 py-3 text-xs font-medium tracking-wider text-ink-muted uppercase">
                    Donor Information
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
                        {item.donorName ? (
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
                              <p className="font-mono">
                                {item.donorPhone ||
                                  item.donorEmail ||
                                  "Recorded by staff"}
                              </p>
                            </Link>
                          ) : (
                            <div>
                              <p className="font-medium text-ink">
                                {item.donorName}
                              </p>
                              <p className="font-mono">
                                {item.donorPhone ||
                                  item.donorEmail ||
                                  "Recorded by staff"}
                              </p>
                            </div>
                          )
                        ) : item.status === "done" ? (
                          "Completed (No donor recorded)"
                        ) : item.status === "canceled" ? (
                          "Canceled"
                        ) : (
                          "Awaiting donor match"
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-1.5 whitespace-nowrap">
                          {item.status === "pending" && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                handleStatusUpdate(item._id, "inprogress")
                              }
                              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-sky-600 px-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-sky-700 disabled:opacity-50"
                            >
                              <Play className="size-3 fill-current" aria-hidden="true" />
                              In Progress
                            </button>
                          )}
                          {item.status === "inprogress" && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleMarkDoneClick(item)}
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
                              {isAdmin && (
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
                              )}
                              {item.status === "inprogress" && (
                                <DropdownMenuItem
                                  onClick={() =>
                                    handleStatusUpdate(item._id, "canceled")
                                  }
                                  className="text-amber-700 dark:text-amber-300"
                                >
                                  <XCircle className="size-4" />
                                  Cancel match
                                </DropdownMenuItem>
                              )}
                              {isAdmin && (
                                <>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem
                                    onClick={() => handleAdminDelete(item._id)}
                                    className="text-thread focus:text-thread"
                                  >
                                    <Trash2 className="size-4" />
                                    Delete
                                  </DropdownMenuItem>
                                </>
                              )}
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

          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-paper px-4 py-3">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => handlePageChange(Math.max(1, page - 1))}
                className="h-8 rounded-[4px] border border-line bg-paper px-3 text-xs font-medium text-ink hover:border-ink disabled:pointer-events-none disabled:opacity-50"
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

      <RecordDonorModal
        key={donorModalItem?._id ?? "closed"}
        open={Boolean(donorModalItem)}
        recipientName={donorModalItem?.recipientName ?? ""}
        bloodGroup={donorModalItem?.bloodGroup ?? ""}
        busy={Boolean(donorModalItem && busyId === donorModalItem._id)}
        onClose={() => setDonorModalItem(null)}
        onConfirm={async (donorInfo) => {
          if (!donorModalItem) return;
          await handleStatusUpdate(donorModalItem._id, "done", donorInfo);
        }}
      />
    </motion.div>
  );
}
