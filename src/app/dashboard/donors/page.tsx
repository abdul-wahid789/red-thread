"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Droplet,
  Eye,
  EyeOff,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  User as UserIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { UserAvatar } from "@/components/layout/UserMenu";
import { notify } from "@/components/toast";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  getDonorProfileDetails,
  type DonorProfileDetails,
} from "@/lib/api/donors";
import { cn } from "@/lib/utils";

const COMPATIBILITY: Record<
  string,
  { donateTo: string[]; receiveFrom: string[] }
> = {
  "O-": {
    donateTo: ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
    receiveFrom: ["O-"],
  },
  "O+": {
    donateTo: ["O+", "A+", "B+", "AB+"],
    receiveFrom: ["O-", "O+"],
  },
  "A-": {
    donateTo: ["A-", "A+", "AB-", "AB+"],
    receiveFrom: ["O-", "A-"],
  },
  "A+": {
    donateTo: ["A+", "AB+"],
    receiveFrom: ["O-", "O+", "A-", "A+"],
  },
  "B-": {
    donateTo: ["B-", "B+", "AB-", "AB+"],
    receiveFrom: ["O-", "B-"],
  },
  "B+": {
    donateTo: ["B+", "AB+"],
    receiveFrom: ["O-", "O+", "B-", "B+"],
  },
  "AB-": {
    donateTo: ["AB-", "AB+"],
    receiveFrom: ["O-", "A-", "B-", "AB-"],
  },
  "AB+": {
    donateTo: ["AB+"],
    receiveFrom: ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
  },
};

type HistoryFilter = "all" | "done" | "inprogress";

function maskPhone(phone: string): string {
  const clean = phone.trim();
  if (clean.length <= 6) return clean;
  return `${clean.slice(0, 5)}••••${clean.slice(-2)}`;
}

function formatDate(isoOrYmd: string | null): string {
  if (!isoOrYmd) return "—";
  const parsed = new Date(
    isoOrYmd.length === 10 ? `${isoOrYmd}T00:00:00` : isoOrYmd
  );
  if (Number.isNaN(parsed.getTime())) return isoOrYmd;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatMonthYear(iso: string | null): string {
  if (!iso) return "RedThread Member";
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return "RedThread Member";
  return `Member since ${parsed.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  })}`;
}

const statusBadgeClass: Record<string, string> = {
  pending:
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
  inprogress:
    "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  done: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  canceled:
    "border-zinc-500/30 bg-zinc-500/10 text-zinc-600 dark:text-zinc-400",
};

export default function DashboardDonorInfoPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id") ?? undefined;
  const email = searchParams.get("email") ?? undefined;

  const hasIdentifier = Boolean(id || email);
  const [donor, setDonor] = useState<DonorProfileDetails | null>(null);
  const [loading, setLoading] = useState(hasIdentifier);
  const [error, setError] = useState<string | null>(
    hasIdentifier ? null : "No donor identifier was provided."
  );
  const [revealPhone, setRevealPhone] = useState(false);
  const [historyFilter, setHistoryFilter] = useState<HistoryFilter>("all");

  useEffect(() => {
    if (!id && !email) {
      return;
    }

    let active = true;

    getDonorProfileDetails({ id, email })
      .then((data) => {
        if (!active) return;
        setDonor(data);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        const msg =
          err instanceof Error ? err.message : "Failed to load donor profile.";
        setError(msg);
        notify.error(msg);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, email]);

  if (loading) {
    return (
      <div className="flex flex-col gap-6">
        <Skeleton className="h-40 w-full rounded-2xl" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Skeleton className="h-80 w-full rounded-2xl lg:col-span-2" />
          <Skeleton className="h-80 w-full rounded-2xl" />
        </div>
      </div>
    );
  }

  if (error || !donor) {
    return (
      <div className="rounded-2xl border border-line bg-paper p-8 text-center">
        <h1 className="text-lg font-semibold text-ink">
          Donor Profile Unavailable
        </h1>
        <p className="mt-1.5 text-sm text-ink-muted">
          {error ?? "Could not find donor information."}
        </p>
        <button
          type="button"
          onClick={() => router.back()}
          className="mt-5 inline-flex h-9 items-center gap-2 rounded-lg bg-thread px-4 text-sm font-medium text-on-thread hover:bg-thread-deep"
        >
          <ArrowLeft className="size-4" />
          Go Back
        </button>
      </div>
    );
  }

  const shortCode = `DNR-${donor.id.slice(-4).toUpperCase()}`;
  const compat = donor.bloodGroup ? COMPATIBILITY[donor.bloodGroup] : undefined;
  const recoveryPct =
    donor.stats.daysSinceLastDonation === null
      ? 100
      : Math.min(
          100,
          Math.round(
            (donor.stats.daysSinceLastDonation / donor.stats.cooldownDays) *
              100
          )
        );

  const doneCount = donor.history.filter((h) => h.status === "done").length;
  const inProgressCount = donor.history.filter(
    (h) => h.status === "inprogress"
  ).length;
  const filteredHistory = donor.history.filter((item) => {
    if (historyFilter === "all") return true;
    return item.status === historyFilter;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex flex-col gap-6"
    >
      {/* Top Dark Crimson Header Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-red-500/20 bg-[#1B0B10] p-6 text-white shadow-sm sm:p-7">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_90%_at_90%_20%,rgba(185,28,28,0.42),transparent_70%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-white"
            >
              <ArrowLeft className="size-3.5" />
              Back · #{shortCode}
            </button>

            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold",
                donor.stats.isEligible
                  ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-200"
                  : "border-amber-400/35 bg-amber-500/15 text-amber-200"
              )}
            >
              <CheckCircle2 className="size-3.5" aria-hidden="true" />
              {donor.stats.isEligible
                ? "Eligible to Donate Now"
                : `Cooldown · ${donor.stats.daysUntilEligible}d left`}
            </span>
          </div>

          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <div className="relative shrink-0">
                <UserAvatar
                  user={{
                    name: donor.name,
                    email: donor.email,
                    image: donor.image,
                  }}
                  size="md"
                />
                {donor.bloodGroup && (
                  <span className="absolute -right-1.5 -bottom-1.5 rounded-md border border-white/20 bg-[#DC2626] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white shadow-xs">
                    {donor.bloodGroup}
                  </span>
                )}
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {donor.name}
                  </h1>
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-slate-200">
                    <ShieldCheck className="size-3" aria-hidden="true" />
                    {donor.role === "admin"
                      ? "Admin"
                      : donor.role === "volunteer"
                        ? "Volunteer"
                        : "Verified Donor"}
                  </span>
                </div>

                <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                  {donor.bloodGroup
                    ? `Blood Group (${donor.bloodGroup})`
                    : "Blood Group Not Set"}
                  {donor.district
                    ? ` · ${donor.upazila ? `${donor.upazila}, ` : ""}${donor.district}`
                    : ""}
                  {` · ${formatMonthYear(donor.memberSince)}`}
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                  {donor.district && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3" aria-hidden="true" />
                      {donor.district} District
                    </span>
                  )}
                  <span className="font-mono">#{shortCode}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {donor.phone && (
                <a
                  href={`tel:${donor.phone}`}
                  className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#DC2626] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#B91C1C]"
                >
                  <Phone className="size-3.5" aria-hidden="true" />
                  Call Donor
                </a>
              )}
              {donor.email && (
                <a
                  href={`mailto:${donor.email}`}
                  className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 text-xs font-medium text-white transition-colors hover:bg-white/15"
                >
                  <Mail className="size-3.5" aria-hidden="true" />
                  Email Donor
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-line bg-paper p-4">
          <div className="flex items-center justify-between text-xs text-ink-muted">
            <span>Completed Donations</span>
            <Droplet className="size-4 text-thread" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-ink tabular-nums">
            {donor.stats.totalDonations}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Verified completed donations
          </p>
        </div>

        <div className="rounded-xl border border-line bg-paper p-4">
          <div className="flex items-center justify-between text-xs text-ink-muted">
            <span>Last Donated</span>
            <Calendar className="size-4 text-emerald-600" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-ink">
            {donor.stats.lastDonatedDate
              ? formatDate(donor.stats.lastDonatedDate)
              : "No record"}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            {donor.stats.daysSinceLastDonation !== null
              ? `${donor.stats.daysSinceLastDonation} days ago`
              : "No completed donation yet"}
          </p>
        </div>

        <div className="rounded-xl border border-line bg-paper p-4">
          <div className="flex items-center justify-between text-xs text-ink-muted">
            <span>Active Matches</span>
            <Clock className="size-4 text-sky-600" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-ink tabular-nums">
            {donor.stats.inProgressCount}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            Currently in progress
          </p>
        </div>

        <div className="rounded-xl border border-line bg-paper p-4">
          <div className="flex items-center justify-between text-xs text-ink-muted">
            <span>90-Day Cooldown</span>
            <Activity className="size-4 text-emerald-600" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-ink">
            {donor.stats.isEligible
              ? "Cleared"
              : `${donor.stats.daysUntilEligible}d left`}
          </p>
          <p className="mt-1 text-xs text-ink-muted">
            {donor.stats.isEligible
              ? "Ready to donate"
              : "Safe recovery window active"}
          </p>
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left Column (2/3) */}
        <div className="flex flex-col gap-6 lg:col-span-2">
          {/* Personal & Location Details */}
          <section className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-9 items-center justify-center rounded-lg bg-thread-soft text-thread">
                  <UserIcon className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-base font-semibold text-ink">
                    Personal &amp; Location Details
                  </h2>
                  <p className="text-xs text-ink-muted">
                    Complete donor directory record
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-ink-muted">
                #{shortCode}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-line bg-surface p-3.5">
                <p className="text-xs text-ink-muted">Full Name</p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {donor.name}
                </p>
              </div>
              <div className="rounded-xl border border-line bg-surface p-3.5">
                <p className="text-xs text-ink-muted">Blood Group</p>
                <p className="mt-1 font-mono text-sm font-semibold text-thread">
                  {donor.bloodGroup || "Not specified"}
                </p>
              </div>
              <div className="rounded-xl border border-line bg-surface p-3.5">
                <p className="text-xs text-ink-muted">District</p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {donor.district || "Not specified"}
                </p>
              </div>
              <div className="rounded-xl border border-line bg-surface p-3.5">
                <p className="text-xs text-ink-muted">Upazila / Area</p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {donor.upazila || "Not specified"}
                </p>
              </div>
            </div>
          </section>

          {/* Medical & Eligibility Status */}
          <section className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-9 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600">
                  <Activity className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-base font-semibold text-ink">
                    Medical &amp; Eligibility Status
                  </h2>
                  <p className="text-xs text-ink-muted">
                    90-day safe recovery window
                  </p>
                </div>
              </div>
              <span
                className={cn(
                  "rounded-full border px-3 py-1 text-xs font-semibold",
                  donor.stats.isEligible
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                    : "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300"
                )}
              >
                {donor.stats.isEligible
                  ? "Cleared to Donate"
                  : "In Recovery Cooldown"}
              </span>
            </div>

            <div className="mt-4 rounded-xl border border-line bg-surface p-4">
              <div className="flex items-center justify-between gap-2 text-xs font-medium">
                <span className="text-ink">90-Day Recovery Window</span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400">
                  {donor.stats.daysSinceLastDonation !== null
                    ? `${donor.stats.daysSinceLastDonation} / ${donor.stats.cooldownDays} days (${recoveryPct}%)`
                    : "No prior cooldown (100%)"}
                </span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-line">
                <div
                  className={cn(
                    "h-full rounded-full transition-all",
                    donor.stats.isEligible ? "bg-emerald-600" : "bg-amber-500"
                  )}
                  style={{ width: `${recoveryPct}%` }}
                />
              </div>
              <p className="mt-2.5 text-xs text-ink-muted">
                {donor.stats.lastDonatedDate
                  ? donor.stats.isEligible
                    ? `Last donation on ${formatDate(donor.stats.lastDonatedDate)}. Eligible for immediate blood donation.`
                    : `Last donation on ${formatDate(donor.stats.lastDonatedDate)}. ${donor.stats.daysUntilEligible} day(s) remaining before next eligible donation.`
                  : "No completed donations recorded yet. Eligible for immediate donation."}
              </p>
            </div>
          </section>

          {/* Verified Donation History (no unit/volume column) */}
          <section className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
              <div>
                <h2 className="text-base font-semibold text-ink">
                  Verified Donation History
                </h2>
                <p className="text-xs text-ink-muted">
                  Recent hospital &amp; dispatch donation records
                </p>
              </div>

              <div className="flex items-center gap-1 rounded-lg border border-line bg-surface p-1 text-xs">
                {(
                  [
                    { key: "all", label: `All (${donor.history.length})` },
                    { key: "done", label: `Completed (${doneCount})` },
                    {
                      key: "inprogress",
                      label: `In Progress (${inProgressCount})`,
                    },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setHistoryFilter(tab.key)}
                    className={cn(
                      "rounded-md px-2.5 py-1 font-medium transition-colors",
                      historyFilter === tab.key
                        ? "bg-paper text-ink shadow-2xs"
                        : "text-ink-muted hover:text-ink"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredHistory.length === 0 ? (
              <div className="py-10 text-center text-xs text-ink-muted">
                No donation records match this filter.
              </div>
            ) : (
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[540px] text-left text-xs">
                  <thead>
                    <tr className="border-b border-line text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                      <th className="py-2.5 pr-3">Date &amp; Time</th>
                      <th className="py-2.5 px-3">Hospital</th>
                      <th className="py-2.5 px-3">Recipient</th>
                      <th className="py-2.5 px-3">Blood Group</th>
                      <th className="py-2.5 pl-3 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {filteredHistory.map((item) => (
                      <tr key={item.id} className="hover:bg-surface/60">
                        <td className="py-3 pr-3 font-mono whitespace-nowrap text-ink">
                          <Link
                            href={`/dashboard/donation-requests/${item.id}`}
                            className="hover:text-thread hover:underline"
                          >
                            {item.donationDate} · {item.donationTime}
                          </Link>
                        </td>
                        <td className="py-3 px-3 text-ink">
                          <p className="font-medium">{item.hospitalName}</p>
                          <p className="text-[11px] text-ink-muted">
                            {item.recipientDistrict}
                            {item.recipientUpazila
                              ? `, ${item.recipientUpazila}`
                              : ""}
                          </p>
                        </td>
                        <td className="py-3 px-3 text-ink">
                          {item.recipientName}
                        </td>
                        <td className="py-3 px-3">
                          <Badge
                            variant="outline"
                            className="border-thread/30 bg-thread-soft font-mono text-[11px] text-thread-ink"
                          >
                            {item.bloodGroup}
                          </Badge>
                        </td>
                        <td className="py-3 pl-3 text-right">
                          <span
                            className={cn(
                              "inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize",
                              statusBadgeClass[item.status] ??
                                statusBadgeClass.pending
                            )}
                          >
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>

        {/* Right Column (1/3) */}
        <div className="flex flex-col gap-6">
          {/* Contact & Availability */}
          <section className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 border-b border-line pb-4">
              <h2 className="text-base font-semibold text-ink">
                Contact &amp; Availability
              </h2>
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize",
                  donor.status === "blocked"
                    ? "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300"
                    : "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                )}
              >
                {donor.status}
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-surface p-3.5">
                <div className="min-w-0">
                  <p className="text-xs text-ink-muted">Phone Number</p>
                  <p className="mt-1 font-mono text-sm font-medium text-ink">
                    {donor.phone
                      ? revealPhone
                        ? donor.phone
                        : maskPhone(donor.phone)
                      : "Not provided"}
                  </p>
                </div>
                {donor.phone && (
                  <button
                    type="button"
                    onClick={() => setRevealPhone((v) => !v)}
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-line bg-paper px-2.5 text-xs font-medium text-ink transition-colors hover:bg-surface"
                  >
                    {revealPhone ? (
                      <>
                        <EyeOff className="size-3.5" aria-hidden="true" />
                        Hide
                      </>
                    ) : (
                      <>
                        <Eye className="size-3.5" aria-hidden="true" />
                        Reveal
                      </>
                    )}
                  </button>
                )}
              </div>

              <div className="rounded-xl border border-line bg-surface p-3.5">
                <p className="text-xs text-ink-muted">Email Address</p>
                <p className="mt-1 font-mono text-xs break-all text-ink sm:text-sm">
                  {donor.email || "Not provided"}
                </p>
              </div>

              {donor.phone && (
                <a
                  href={`tel:${donor.phone}`}
                  className="mt-1 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-thread px-4 text-xs font-semibold text-on-thread transition-colors hover:bg-thread-deep"
                >
                  <Phone className="size-3.5" aria-hidden="true" />
                  Contact Donor
                </a>
              )}
            </div>
          </section>

          {/* Blood Compatibility */}
          {compat && (
            <section className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
              <div className="flex items-center gap-2 border-b border-line pb-4">
                <Droplet className="size-4 text-thread" aria-hidden="true" />
                <h2 className="text-base font-semibold text-ink">
                  {donor.bloodGroup} Compatibility
                </h2>
              </div>

              <div className="mt-4 flex flex-col gap-3">
                <div className="rounded-xl border border-line bg-surface p-3.5">
                  <p className="text-xs text-ink-muted">
                    Can Donate Red Cells To
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {compat.donateTo.map((bg) => (
                      <span
                        key={bg}
                        className="rounded-md border border-thread/25 bg-thread-soft px-2 py-0.5 font-mono text-xs font-semibold text-thread-ink"
                      >
                        {bg}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-line bg-surface p-3.5">
                  <p className="text-xs text-ink-muted">Can Receive From</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {compat.receiveFrom.map((bg) => (
                      <span
                        key={bg}
                        className="rounded-md border border-line bg-paper px-2 py-0.5 font-mono text-xs font-semibold text-ink"
                      >
                        {bg}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </motion.div>
  );
}
