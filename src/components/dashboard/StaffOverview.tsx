"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Droplet,
  HeartHandshake,
  Lock,
  User as UserIcon,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { notify } from "@/components/toast";
import { Badge } from "@/components/ui/badge";
import {
  updateDonationRequestStatus,
  type DonationRequestItem,
  type StaffDonorInfoInput,
  type StaffOverviewData,
} from "@/lib/api/dashboard";
import { ActivityChart } from "./ActivityChart";
import { AnimatedNumber } from "./AnimatedNumber";
import { RecordDonorModal } from "./RecordDonorModal";
import { MobileRequestCard } from "./MobileRequestCard";
import { RecentRequestsTable } from "./RecentRequestsTable";

interface StaffOverviewProps {
  userName: string;
  data: StaffOverviewData;
  onRequestsChange: (next: DonationRequestItem[]) => void;
}

const statusBadgeClass: Record<string, string> = {
  pending:
    "border-on-warning-container/20 bg-warning-container text-on-warning-container",
  inprogress: "border-ink/20 bg-surface text-ink",
  done: "border-success/30 bg-success/10 text-success",
  canceled: "border-thread/30 bg-thread-soft text-thread-ink",
};

export function StaffOverview({
  userName,
  data,
  onRequestsChange,
}: StaffOverviewProps) {
  const { role, stats, activity, recentRequests } = data;
  const isAdmin = role === "admin";
  const [busyId, setBusyId] = useState<string | null>(null);
  const [donorModalItem, setDonorModalItem] =
    useState<DonationRequestItem | null>(null);

  const kpis = [
    {
      label: "Total Users (Donors)",
      value: stats.totalUsers,
      detail: "Registered platform accounts",
      icon: Users,
      iconWrap: "bg-thread-soft text-thread-ink",
    },
    {
      label: "Total Funding",
      value: stats.totalFundingBdt,
      prefix: "৳ ",
      detail: "Verified Stripe BDT contributions",
      icon: HeartHandshake,
      iconWrap: "bg-success/10 text-success",
    },
    {
      label: "Total Blood Donation Requests",
      value: stats.totalRequests,
      detail: `${stats.pendingRequests} pending · ${stats.inProgressRequests} in progress · ${stats.completedRequests} completed`,
      icon: Droplet,
      iconWrap: "bg-surface text-ink",
    },
  ];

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
      onRequestsChange(
        recentRequests.map((item) => (item._id === id ? updated : item))
      );
      setDonorModalItem(null);
      notify.success(`Request marked as ${nextStatus}.`);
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

  return (
    <div className="flex flex-col gap-6">
      {/* Welcome Banner */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-lg border border-white/10 bg-[#0B1120] p-6 text-slate-50 sm:p-8"
      >
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_80%_at_85%_15%,rgba(153,27,27,0.42),transparent_70%)]"
          aria-hidden="true"
        />
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex max-w-xl flex-col gap-2">
            <span className="text-xs font-medium tracking-wider text-slate-300 uppercase">
              {isAdmin
                ? "Admin Control Workspace"
                : "Volunteer Coordination Workspace"}
            </span>
            <h1 className="text-2xl leading-[1.15] font-semibold tracking-[-0.025em] text-white sm:text-3xl">
              Welcome back, {userName}.
            </h1>
            <p className="text-sm leading-[1.6] text-slate-300">
              {isAdmin
                ? "Monitor platform users, total funding, and all blood donation requests across Bangladesh."
                : "Monitor donor capacity, community funding milestones, and coordinate live blood donation request statuses."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/dashboard/all-blood-donation-request"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#DC2626] px-4 text-sm font-medium text-white transition-colors hover:bg-[#B91C1C]"
            >
              <Droplet className="size-4" aria-hidden="true" />
              {isAdmin ? "Manage Blood Requests" : "Manage Request Statuses"}
            </Link>
            <Link
              href={isAdmin ? "/dashboard/all-users" : "/dashboard/profile"}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-white/15 bg-white/10 px-4 text-sm font-medium text-white transition-colors hover:bg-white/15"
            >
              <UserIcon className="size-4" aria-hidden="true" />
              {isAdmin ? "Manage Users" : "View Profile"}
            </Link>
          </div>
        </div>
      </motion.section>

      {/* 3 Featured Stat Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {kpis.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between gap-3 rounded-lg border border-line bg-paper p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-ink-muted">
                  {item.label}
                </span>
                <span
                  className={`inline-flex size-8 items-center justify-center rounded-md ${item.iconWrap}`}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </span>
              </div>
              <div>
                <p className="text-2xl font-semibold tracking-[-0.025em] text-ink">
                  <AnimatedNumber value={item.value} prefix={item.prefix} />
                </p>
                <p className="mt-1 text-xs font-medium text-ink-muted">
                  {item.detail}
                </p>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Chart + Blood Group Demand (Admin) or Volunteer Scope */}
      {isAdmin ? (
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ActivityChart
              data={activity}
              subtitle="Monthly request volume across all districts"
            />
          </div>

          <article className="flex flex-col justify-between gap-4 rounded-lg border border-line bg-paper p-5 lg:col-span-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-[17px] font-semibold tracking-[-0.02em] text-ink">
                  Blood Group Demand
                </h2>
                <p className="text-xs font-medium text-ink-muted">
                  Live fulfillment ratio by blood type
                </p>
              </div>
              <Badge variant="secondary" className="text-[10px]">
                Live
              </Badge>
            </div>

            <div className="flex flex-col gap-3">
              {(data.bloodGroupDemand ?? []).length === 0 ? (
                <p className="text-xs text-ink-muted">
                  No blood group demand data yet.
                </p>
              ) : (
                (data.bloodGroupDemand ?? []).map((item, idx) => (
                  <div key={item.group} className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-ink">
                        {item.group}
                      </span>
                      <span className="font-mono text-ink-muted tabular-nums">
                        {item.open} open · {item.fulfillmentPct}% fulfilled
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-surface">
                      <motion.div
                        initial={{ width: "0%" }}
                        animate={{ width: `${item.fulfillmentPct}%` }}
                        transition={{
                          duration: 0.65,
                          delay: idx * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={
                          idx === 0
                            ? "h-full rounded-full bg-thread"
                            : "h-full rounded-full bg-success"
                        }
                      />
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line pt-3 text-xs">
              <span className="text-ink-muted">
                Blocked accounts requiring review
              </span>
              <Link
                href="/dashboard/all-users"
                className="font-medium text-thread hover:underline underline-offset-4"
              >
                Review {stats.blockedUsers ?? 0} blocked →
              </Link>
            </div>
          </article>
        </div>
      ) : (
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ActivityChart
              data={activity}
              subtitle="Monthly request volume across the network"
            />
          </div>

          <article className="flex flex-col justify-between gap-4 rounded-lg border border-line bg-paper p-5 lg:col-span-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-[17px] font-semibold tracking-[-0.02em] text-ink">
                  Volunteer Access Scope
                </h2>
                <p className="text-xs font-medium text-ink-muted">
                  Permitted actions under Volunteer role policy
                </p>
              </div>
              <Badge variant="secondary" className="text-[10px]">
                RBAC Active
              </Badge>
            </div>

            <div className="flex flex-col gap-2.5">
              <div className="flex items-start gap-2.5 rounded-md border border-success/25 bg-success/10 p-3">
                <CheckCircle2
                  className="mt-0.5 size-4 shrink-0 text-success"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-ink">
                    View &amp; Filter All Requests
                  </p>
                  <p className="text-[11px] text-ink-muted">
                    Browse network requests and filter by pending, inprogress,
                    done, or canceled.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-md border border-success/25 bg-success/10 p-3">
                <CheckCircle2
                  className="mt-0.5 size-4 shrink-0 text-success"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-ink">
                    Update Donation Status Only
                  </p>
                  <p className="text-[11px] text-ink-muted">
                    Advance pending requests to inprogress, or mark active
                    matches done or canceled.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-md border border-line bg-surface p-3">
                <Lock
                  className="mt-0.5 size-4 shrink-0 text-ink-muted"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-ink">
                    Restricted Admin Actions
                  </p>
                  <p className="text-[11px] text-ink-muted">
                    Editing request details, deleting requests, and user
                    controls are admin-only.
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>
      )}

      {/* Priority Queue (Status-only for Volunteer; full table for Admin) */}
      {isAdmin ? (
        <RecentRequestsTable
          requests={recentRequests}
          onRequestsChange={onRequestsChange}
          title="Recent Platform Blood Requests"
          subtitle="Latest requests across the network."
          viewAllHref="/dashboard/all-blood-donation-request"
          viewAllLabel="View All Blood Requests"
        />
      ) : (
        recentRequests.length > 0 && (
          <div className="flex flex-col overflow-hidden rounded-lg border border-line bg-paper">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-5">
              <div>
                <h2 className="text-[17px] font-semibold tracking-[-0.02em] text-ink">
                  Priority Donation Queue
                </h2>
                <p className="text-xs font-medium text-ink-muted">
                  Quick status coordination for the latest blood requests across
                  Bangladesh.
                </p>
              </div>
              <Link
                href="/dashboard/all-blood-donation-request"
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-line bg-surface px-3.5 text-xs font-medium text-ink hover:border-ink"
              >
                View All Requests
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="flex flex-col gap-3 p-4 md:hidden">
              {recentRequests.map((item) => (
                <MobileRequestCard
                  key={item._id}
                  item={item}
                  busy={busyId === item._id}
                  allowMarkInProgress
                  showView
                  onStatusChange={handleStatusUpdate}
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
                      Blood
                    </th>
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-ink-muted uppercase">
                      Status
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium tracking-wider text-ink-muted uppercase">
                      Status Action
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {recentRequests.map((item) => {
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
                            className={`inline-flex rounded-[4px] border px-2 py-0.5 text-xs font-medium ${
                              statusBadgeClass[item.status] ??
                              statusBadgeClass.pending
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <div className="inline-flex items-center justify-end gap-1.5">
                            {item.status === "pending" && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() =>
                                  handleStatusUpdate(item._id, "inprogress")
                                }
                                className="rounded-[4px] border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink hover:border-ink disabled:opacity-50"
                              >
                                Mark In Progress
                              </button>
                            )}
                            {item.status === "inprogress" && (
                              <>
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => handleMarkDoneClick(item)}
                                  className="rounded-[4px] bg-success px-2.5 py-1 text-xs font-medium text-white hover:opacity-90 disabled:opacity-50"
                                >
                                  Done
                                </button>
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    handleStatusUpdate(item._id, "canceled")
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
                            {(item.status === "done" ||
                              item.status === "canceled") && (
                              <span className="text-xs text-ink-muted">
                                Closed
                              </span>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )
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
    </div>
  );
}
