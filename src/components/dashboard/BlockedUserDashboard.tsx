"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  FileCheck2,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Send,
  ShieldAlert,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { notify } from "@/components/toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  getMyUnblockAppeal,
  submitUnblockAppeal,
  type UnblockAppeal,
} from "@/lib/api/appeals";

const APPEAL_REASONS = [
  "Misunderstanding / Hospital verification delay",
  "Account security or unauthorized access",
  "First-time guideline mistake",
  "Other account review inquiry",
] as const;

const SUSPENDED_ACTIONS = [
  "Creating or editing blood donation requests",
  "Responding to or claiming donor matches",
  "Appearing in public donor search results",
  "Posting community feedback or AI actions",
] as const;

const ACCESSIBLE_ACTIONS = [
  "Viewing past donation & request history (read-only)",
  "Submitting one formal unblock appeal",
  "Contacting Trust & Safety support via email",
  "Browsing public emergency information",
] as const;

interface BlockedUserInfo {
  name: string;
  email: string;
  bloodGroup?: string | null;
  district?: string | null;
}

interface BlockedUserDashboardProps {
  user: BlockedUserInfo;
  onSignOut: () => void;
}

export function BlockedUserDashboard({
  user,
  onSignOut,
}: BlockedUserDashboardProps) {
  const appealSectionRef = useRef<HTMLDivElement>(null);
  const [reason, setReason] = useState<string>(APPEAL_REASONS[0]);
  const [explanation, setExplanation] = useState("");
  const [confirmedAccurate, setConfirmedAccurate] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [appealSubmitted, setAppealSubmitted] = useState(false);
  const [existingAppeal, setExistingAppeal] = useState<UnblockAppeal | null>(
    null
  );

  useEffect(() => {
    let active = true;
    getMyUnblockAppeal()
      .then((appeal) => {
        if (!active || !appeal) return;
        setExistingAppeal(appeal);
        if (appeal.status === "pending") {
          setAppealSubmitted(true);
        }
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  const scrollToAppeal = () => {
    appealSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleSubmitAppeal = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = explanation.trim();

    if (trimmed.length < 10) {
      notify.warning(
        "Please provide at least 10 characters explaining your unblock appeal."
      );
      return;
    }
    if (!confirmedAccurate) {
      notify.warning("Please confirm that the details above are accurate.");
      return;
    }

    setSubmitting(true);
    try {
      const created = await submitUnblockAppeal({
        reason,
        explanation: trimmed,
      });

      setExistingAppeal(created);
      setAppealSubmitted(true);
      setExplanation("");
      notify.success(
        "Unblock appeal submitted!",
        "Trust & Safety will review your appeal within 24–48 hours."
      );
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Failed to submit unblock appeal."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-6"
    >
      {/* Top Blocked Account Banner (matches Stitch header design) */}
      <section className="relative overflow-hidden rounded-2xl border border-red-500/25 border-l-4 border-l-[#DC2626] bg-[#160B10] p-6 text-white shadow-sm sm:p-8">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_90%_at_90%_20%,rgba(185,28,28,0.38),transparent_70%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,rgba(248,113,113,0.18)_1px,transparent_1px),linear-gradient(to_bottom,rgba(248,113,113,0.18)_1px,transparent_1px)] [background-size:32px_32px]"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex max-w-2xl items-start gap-4">
            <span className="hidden size-12 shrink-0 items-center justify-center rounded-full border border-red-500/40 bg-red-500/15 text-red-400 shadow-[0_0_24px_rgba(220,38,38,0.35)] sm:inline-flex">
              <ShieldAlert className="size-6" aria-hidden="true" />
            </span>

            <div className="flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/35 bg-red-500/15 px-3 py-0.5 text-[11px] font-semibold text-red-200">
                  <Lock className="size-3" aria-hidden="true" />
                  Account Status: Blocked
                </span>
                <span className="font-mono text-[11px] tracking-wider text-slate-400">
                  ERR_ACCOUNT_BLOCKED · #ADM-BLK-204
                </span>
              </div>

              <h1 className="text-2xl leading-tight font-semibold tracking-[-0.025em] text-white sm:text-3xl">
                Your RedThread account has been blocked
              </h1>

              <p className="text-sm leading-relaxed text-slate-300">
                An administrator has restricted your donor and requester
                privileges. You cannot create blood requests, respond to active
                matches, or modify your profile until this block is reviewed and
                lifted.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={scrollToAppeal}
              className="uiverse-btn-shine inline-flex h-10 items-center gap-2 rounded-lg bg-[#DC2626] px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#B91C1C]"
            >
              <FileCheck2 className="size-4" aria-hidden="true" />
              Submit Unblock Appeal
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 text-sm font-medium text-white transition-colors hover:bg-white/20"
            >
              <LogOut className="size-4" aria-hidden="true" />
              Sign Out
            </button>
          </div>
        </div>
      </section>

      {/* Main 2-Column Body */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left Column: Restriction Details & What This Means */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          {/* Restriction Details Card */}
          <section className="rounded-xl border border-line bg-paper p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-thread/20 bg-thread-soft text-thread">
                  <AlertCircle className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-base font-semibold text-ink">
                    Restriction Details
                  </h2>
                  <p className="text-xs text-ink-muted">
                    Logged by RedThread Trust &amp; Safety
                  </p>
                </div>
              </div>
              <span className="inline-flex rounded-full border border-rose-500/30 bg-rose-500/10 px-2.5 py-0.5 text-xs font-semibold text-rose-700 dark:text-rose-300">
                Suspended
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-line bg-surface p-3.5">
                <p className="text-[11px] font-medium text-ink-muted">
                  Account Holder
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {user.name}
                </p>
              </div>
              <div className="rounded-lg border border-line bg-surface p-3.5">
                <p className="text-[11px] font-medium text-ink-muted">
                  Registered Email
                </p>
                <p className="mt-1 truncate font-mono text-xs font-semibold text-ink">
                  {user.email}
                </p>
              </div>
              <div className="rounded-lg border border-line bg-surface p-3.5">
                <p className="text-[11px] font-medium text-ink-muted">
                  Blood Group &amp; District
                </p>
                <p className="mt-1 text-sm font-semibold text-ink">
                  {user.bloodGroup || "—"}
                  {user.district ? ` · ${user.district}` : ""}
                </p>
              </div>
              <div className="rounded-lg border border-line bg-surface p-3.5">
                <p className="text-[11px] font-medium text-ink-muted">
                  Account Access
                </p>
                <p className="mt-1 font-mono text-xs font-semibold text-thread">
                  Read-Only · Appeal Pending Review
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-lg border border-thread/25 bg-thread-soft/70 p-4">
              <p className="text-[10px] font-semibold tracking-wider text-thread-ink uppercase">
                Restriction Notice
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink">
                Your account privileges were restricted by an administrator due
                to policy or verification review. Submit an unblock appeal with
                supporting context to restore active donor and requester access.
              </p>
            </div>
          </section>

          {/* What This Restriction Means */}
          <section className="rounded-xl border border-line bg-paper p-5 sm:p-6">
            <h2 className="text-base font-semibold text-ink">
              What This Restriction Means
            </h2>
            <p className="mt-0.5 text-xs text-ink-muted">
              Overview of suspended actions and read-only records
            </p>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg border border-line bg-surface p-4">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                  <XCircle className="size-3.5 text-thread" />
                  Suspended Actions
                </p>
                <ul className="mt-3 space-y-2.5 text-xs text-ink-muted">
                  {SUSPENDED_ACTIONS.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <XCircle className="mt-0.5 size-3.5 shrink-0 text-thread" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-line bg-surface p-4">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-ink">
                  <Eye className="size-3.5 text-emerald-600" />
                  Still Accessible
                </p>
                <ul className="mt-3 space-y-2.5 text-xs text-ink-muted">
                  {ACCESSIBLE_ACTIONS.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-emerald-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Unblock Appeal Card */}
        <div ref={appealSectionRef} className="lg:col-span-5">
          <section className="rounded-xl border border-line bg-paper p-5 sm:p-6">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold text-ink">
                  Unblock Appeal
                </h2>
                <p className="text-xs text-ink-muted">
                  Reviewed within 24–48 hours
                </p>
              </div>
              <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                1 Appeal Allowed
              </span>
            </div>

            {appealSubmitted ? (
              <div className="mt-5 flex flex-col items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="size-4" />
                  Appeal Pending Admin Review
                </div>
                <p className="text-xs leading-relaxed text-ink-muted">
                  Your appeal has been logged for the RedThread admin team
                  {existingAppeal?.reason ? (
                    <>
                      {" "}
                      under{" "}
                      <strong className="text-ink">
                        {existingAppeal.reason}
                      </strong>
                    </>
                  ) : null}
                  . You will receive an update at{" "}
                  <strong className="text-ink">{user.email}</strong>.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmitAppeal}
                className="mt-5 flex flex-col gap-4"
              >
                {existingAppeal?.status === "rejected" && (
                  <div className="rounded-lg border border-red-500/25 bg-red-500/10 p-3 text-xs text-red-700 dark:text-red-300">
                    <p className="font-semibold">Previous Appeal Rejected</p>
                    {existingAppeal.adminNote && (
                      <p className="mt-1 text-ink-muted">
                        Admin note: {existingAppeal.adminNote}
                      </p>
                    )}
                  </div>
                )}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-ink">
                    Reason for Appeal
                  </label>
                  <Select
                    value={reason}
                    onValueChange={(val) => {
                      if (val) setReason(val);
                    }}
                  >
                    <SelectTrigger className="h-10 w-full rounded-md border border-line bg-surface px-3 text-xs text-ink sm:text-sm">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {APPEAL_REASONS.map((r) => (
                        <SelectItem key={r} value={r}>
                          {r}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <label
                      htmlFor="appeal-explanation"
                      className="font-medium text-ink"
                    >
                      Explanation &amp; Verification Info
                    </label>
                    <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                      {explanation.length} / 500
                    </span>
                  </div>
                  <textarea
                    id="appeal-explanation"
                    rows={4}
                    maxLength={500}
                    value={explanation}
                    onChange={(e) => setExplanation(e.target.value)}
                    placeholder="Share your hospital slip number, context for the flagged requests, or steps taken to prevent future issues..."
                    className="w-full rounded-md border border-line bg-surface p-3 text-xs leading-relaxed text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-paper focus:outline-none sm:text-sm"
                  />
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 text-xs text-ink-muted select-none">
                  <input
                    type="checkbox"
                    checked={confirmedAccurate}
                    onChange={(e) => setConfirmedAccurate(e.target.checked)}
                    className="mt-0.5 size-4 rounded border-line accent-thread"
                  />
                  <span>
                    I confirm the details above are accurate and agree to
                    RedThread&apos;s verified blood request guidelines.
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="uiverse-btn-shine inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-thread px-4 text-sm font-semibold text-on-thread transition-colors hover:bg-thread-deep disabled:opacity-50"
                >
                  {submitting ? (
                    <Loader2
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Send className="size-4" aria-hidden="true" />
                  )}
                  {submitting ? "Submitting..." : "Submit Appeal for Review"}
                </button>
              </form>
            )}

            <div className="mt-5 border-t border-line pt-4">
              <p className="text-xs text-ink-muted">Need direct assistance?</p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                <a
                  href="mailto:abdulwahid.contact@gmail.com"
                  className="inline-flex items-center gap-1.5 font-medium text-thread hover:underline"
                >
                  <Mail className="size-3.5" aria-hidden="true" />
                  abdulwahid.contact@gmail.com
                </a>
                <Link
                  href="/dashboard/my-donation-requests"
                  className="inline-flex items-center gap-1 font-medium text-ink hover:text-thread"
                >
                  View Past History
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
