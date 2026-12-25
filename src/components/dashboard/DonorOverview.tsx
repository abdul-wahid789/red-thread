"use client";

import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Clock,
  FileText,
  HeartHandshake,
  MessageSquare,
  Plus,
  User as UserIcon,
} from "lucide-react";
import { motion } from "motion/react";
import type {
  DonationRequestItem,
  DonorOverviewData,
} from "@/lib/api/dashboard";
import { ActivityChart } from "./ActivityChart";
import { AnimatedNumber } from "./AnimatedNumber";
import { RecentRequestsTable } from "./RecentRequestsTable";

interface DonorOverviewProps {
  userName: string;
  data: DonorOverviewData;
  onRequestsChange: (next: DonationRequestItem[]) => void;
}

export function DonorOverview({
  userName,
  data,
  onRequestsChange,
}: DonorOverviewProps) {
  const { stats, activity, recentRequests } = data;

  const kpis = [
    {
      label: "Total Requests",
      value: stats.totalRequests,
      detail: `${stats.inProgressRequests} active · ${stats.pendingRequests} pending · ${stats.completedRequests} done`,
      icon: FileText,
      iconWrap: "bg-thread-soft text-thread-ink",
    },
    {
      label: "In Progress Match",
      value: stats.inProgressRequests,
      detail:
        stats.inProgressRequests > 0
          ? "Donor assigned and active"
          : "No active match right now",
      icon: Activity,
      iconWrap: "bg-surface text-ink",
    },
    {
      label: "Recovery Cooldown",
      value: stats.recoveryDaysRemaining,
      suffix: " days",
      detail:
        stats.recoveryDaysRemaining === 0
          ? "Eligible for whole-blood donation"
          : "90-day safe recovery window",
      icon: Clock,
      iconWrap: "bg-warning-container text-on-warning-container",
    },
    {
      label: "Donations Completed",
      value: stats.donationsCompleted,
      suffix: " Units",
      detail: "Verified donor contributions",
      icon: HeartHandshake,
      iconWrap: "bg-success/10 text-success",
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
              Overview · Donor Workspace
            </span>
            <h1 className="text-2xl leading-[1.15] font-semibold tracking-[-0.025em] text-white sm:text-3xl">
              Welcome back, {userName}.
            </h1>
            <p className="text-sm leading-[1.6] text-slate-300">
              Track your active blood donation requests, monitor donor
              responses, and manage your 90-day safe recovery window.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/dashboard/create-donation-request"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#DC2626] px-4 text-sm font-medium text-white transition-colors hover:bg-[#B91C1C]"
            >
              <Plus className="size-4" aria-hidden="true" />
              Create Donation Request
            </Link>
            <Link
              href="/dashboard/profile"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-white/15 bg-white/10 px-4 text-sm font-medium text-white transition-colors hover:bg-white/15"
            >
              <UserIcon className="size-4" aria-hidden="true" />
              Edit Profile
            </Link>
          </div>
        </div>
      </motion.section>

      {/* KPI Cards + 6-Month Activity Chart */}
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {kpis.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.05,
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
                    <AnimatedNumber value={item.value} suffix={item.suffix} />
                  </p>
                  <p className="mt-1 text-xs font-medium text-ink-muted">
                    {item.detail}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="lg:col-span-5">
          <ActivityChart
            data={activity}
            subtitle="Your requests fulfilled vs. active"
          />
        </div>
      </div>

      {/* Max 3 Recent Donation Requests (hidden automatically if empty) */}
      <RecentRequestsTable
        requests={recentRequests}
        onRequestsChange={onRequestsChange}
      />

      {/* Quick Feedback Prompt */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-line bg-paper p-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3 sm:items-center">
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-thread-soft text-thread">
            <MessageSquare className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">
              How was your recent RedThread experience?
            </p>
            <p className="text-xs text-ink-muted">
              Rate volunteer dispatch speed or share suggestions to help us
              improve donor matching.
            </p>
          </div>
        </div>
        <Link
          href="/dashboard/feedback"
          className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-md bg-thread px-4 text-xs font-semibold text-on-thread transition-colors hover:bg-thread-deep"
        >
          Give Feedback
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
