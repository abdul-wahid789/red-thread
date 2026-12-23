"use client";

import Link from "next/link";
import { Droplet, HeartHandshake, Users } from "lucide-react";
import { motion } from "motion/react";
import type {
  DonationRequestItem,
  StaffOverviewData,
} from "@/lib/api/dashboard";
import { ActivityChart } from "./ActivityChart";
import { AnimatedNumber } from "./AnimatedNumber";
import { RecentRequestsTable } from "./RecentRequestsTable";

interface StaffOverviewProps {
  userName: string;
  data: StaffOverviewData;
  onRequestsChange: (next: DonationRequestItem[]) => void;
}

export function StaffOverview({
  userName,
  data,
  onRequestsChange,
}: StaffOverviewProps) {
  const { role, stats, activity, recentRequests } = data;
  const isAdmin = role === "admin";

  const kpis = [
    {
      label: "Total Donors & Users",
      value: stats.totalUsers,
      detail: "Registered platform accounts",
      icon: Users,
      iconWrap: "bg-surface text-ink",
    },
    {
      label: "Total Funding",
      value: stats.totalFundingBdt,
      prefix: "৳ ",
      detail: "Verified BDT contributions",
      icon: HeartHandshake,
      iconWrap: "bg-success/10 text-success",
    },
    {
      label: "Total Blood Requests",
      value: stats.totalRequests,
      detail: `${stats.pendingRequests} pending · ${stats.inProgressRequests} in progress · ${stats.completedRequests} done`,
      icon: Droplet,
      iconWrap: "bg-thread-soft text-thread-ink",
    },
  ];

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
              Overview · {isAdmin ? "Admin Control" : "Volunteer Dispatch"}
            </span>
            <h1 className="text-2xl leading-[1.15] font-semibold tracking-[-0.025em] text-white sm:text-3xl">
              Welcome back, {userName}.
            </h1>
            <p className="text-sm leading-[1.6] text-slate-300">
              {isAdmin
                ? "Monitor platform users, total funding, and all blood donation requests across Bangladesh."
                : "Coordinate active blood donation requests, update request statuses, and monitor platform activity."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/dashboard/all-blood-donation-request"
              className="inline-flex h-10 items-center justify-center rounded-md bg-[#DC2626] px-4 text-sm font-medium text-white transition-colors hover:bg-[#B91C1C]"
            >
              Manage Blood Requests
            </Link>
            {isAdmin && (
              <Link
                href="/dashboard/all-users"
                className="inline-flex h-10 items-center justify-center rounded-md border border-white/15 bg-white/10 px-4 text-sm font-medium text-white transition-colors hover:bg-white/15"
              >
                Manage Users
              </Link>
            )}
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

      {/* 6-Month Activity Chart */}
      <ActivityChart
        data={activity}
        subtitle="Platform-wide requests completed vs. pending"
      />

      {/* Recent Platform Requests */}
      <RecentRequestsTable
        requests={recentRequests}
        onRequestsChange={onRequestsChange}
        title="Recent Platform Blood Requests"
        subtitle="Latest requests across the network."
        viewAllHref="/dashboard/all-blood-donation-request"
        viewAllLabel="View All Blood Requests"
      />
    </div>
  );
}
