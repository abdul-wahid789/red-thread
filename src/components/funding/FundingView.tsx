"use client";

import { useEffect, useState, type FormEvent } from "react";
import { HeartHandshake, Loader2, Plus, X } from "lucide-react";
import { motion } from "motion/react";
import { AnimatedNumber } from "@/components/dashboard/AnimatedNumber";
import { notify } from "@/components/toast";
import { Skeleton } from "@/components/ui/skeleton";
import {
  createFundingCheckout,
  getFundingList,
  type FundRecord,
} from "@/lib/api/funding";
import { cn } from "@/lib/utils";

const presetAmounts = [100, 500, 1000, 2500] as const;

export function FundingView() {
  const [items, setItems] = useState<FundRecord[]>([]);
  const [totalBdt, setTotalBdt] = useState(0);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [amount, setAmount] = useState("500");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    getFundingList()
      .then((data) => {
        if (!cancelled) {
          setItems(data.items);
          setTotalBdt(data.totalFundingBdt);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          notify.error(
            err instanceof Error ? err.message : "Failed to load funding records."
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleCheckout = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const parsed = Number(amount);
    if (!Number.isFinite(parsed) || parsed < 50) {
      notify.warning("Minimum contribution is 50 BDT.");
      return;
    }

    setSubmitting(true);
    try {
      const { url } = await createFundingCheckout(parsed);
      window.location.assign(url);
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Could not start Stripe checkout."
      );
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-6"
    >
      {/* Header + Give Fund CTA */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-[-0.025em] text-ink">
            Funding &amp; Contributions
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Support RedThread blood dispatch operations with Stripe (BDT).
          </p>
        </div>

        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex h-10 items-center gap-2 rounded-md bg-thread px-4 text-sm font-medium text-on-thread transition-colors hover:bg-thread-deep"
        >
          <Plus className="size-4" aria-hidden="true" />
          Give Fund
        </button>
      </div>

      {/* Total Funding Card */}
      {loading ? (
        <div className="rounded-lg border border-line bg-paper p-5">
          <Skeleton className="h-3.5 w-36" />
          <Skeleton className="mt-3 h-8 w-40" />
        </div>
      ) : (
        <div className="flex items-center justify-between rounded-lg border border-line bg-paper p-5">
          <div>
            <p className="text-xs font-medium text-ink-muted">
              Total Organization Funding
            </p>
            <p className="mt-1 text-3xl font-semibold tracking-[-0.025em] text-ink">
              <AnimatedNumber value={totalBdt} prefix="৳ " />
            </p>
          </div>
          <span className="inline-flex size-10 items-center justify-center rounded-md bg-success/10 text-success">
            <HeartHandshake className="size-5" aria-hidden="true" />
          </span>
        </div>
      )}

      {/* Funding Table */}
      {loading ? (
        <div className="overflow-hidden rounded-lg border border-line bg-paper">
          <div className="border-b border-line p-4">
            <Skeleton className="h-4 w-40" />
          </div>
          <div className="divide-y divide-line">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-4 px-4 py-4"
              >
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-28" />
              </div>
            ))}
          </div>
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-line bg-paper p-10 text-center">
          <HeartHandshake className="size-8 text-ink-muted" aria-hidden="true" />
          <h2 className="text-base font-semibold text-ink">
            No funding records yet
          </h2>
          <p className="max-w-sm text-sm text-ink-muted">
            Be the first to contribute to RedThread emergency blood dispatch.
          </p>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="mt-2 inline-flex h-10 items-center gap-2 rounded-md bg-thread px-4 text-sm font-medium text-on-thread hover:bg-thread-deep"
          >
            Give Fund
          </button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-line bg-paper">
          <div className="border-b border-line p-4">
            <h2 className="text-sm font-semibold text-ink">
              Contribution History ({items.length})
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-line bg-surface">
                  <th className="px-4 py-3 text-xs font-medium tracking-wider text-ink-muted uppercase">
                    Contributor
                  </th>
                  <th className="px-4 py-3 text-xs font-medium tracking-wider text-ink-muted uppercase">
                    Amount
                  </th>
                  <th className="px-4 py-3 text-xs font-medium tracking-wider text-ink-muted uppercase">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {items.map((fund) => (
                  <tr key={fund._id} className="hover:bg-surface/60">
                    <td className="px-4 py-3.5 text-sm font-medium text-ink">
                      {fund.userName}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-sm font-semibold text-success tabular-nums">
                      ৳ {fund.amount.toLocaleString()}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-ink-muted tabular-nums">
                      {new Date(fund.createdAt).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Give Fund Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-xs"
          onClick={() => setModalOpen(false)}
        >
          <form
            onSubmit={handleCheckout}
            role="dialog"
            aria-modal="true"
            aria-labelledby="give-fund-title"
            className="flex w-full max-w-md flex-col gap-5 rounded-xl border border-line bg-paper p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="give-fund-title"
                  className="text-lg font-semibold text-ink"
                >
                  Give Fund via Stripe
                </h2>
                <p className="mt-1 text-xs text-ink-muted">
                  Minimum contribution is 50 BDT. Processed securely in Stripe
                  sandbox.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="inline-flex size-8 items-center justify-center rounded-md text-ink-muted hover:bg-surface hover:text-ink"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {presetAmounts.map((preset) => {
                const selected = Number(amount) === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmount(String(preset))}
                    className={cn(
                      "h-9 rounded-md border font-mono text-xs font-medium tabular-nums transition-colors",
                      selected
                        ? "border-thread bg-thread-soft text-thread-ink"
                        : "border-line bg-surface text-ink hover:border-ink"
                    )}
                  >
                    ৳{preset}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="fund-amount"
                className="text-xs font-medium text-ink"
              >
                Amount (BDT)
              </label>
              <input
                id="fund-amount"
                type="number"
                min={50}
                step="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                className="h-10 w-full rounded-md border border-line bg-surface px-3 font-mono text-sm text-ink focus:border-ink focus:bg-paper focus:outline-none focus:ring-2 focus:ring-ink/10"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="h-10 rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-paper"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex h-10 items-center gap-2 rounded-md bg-thread px-5 text-sm font-medium text-on-thread transition-colors hover:bg-thread-deep disabled:opacity-60"
              >
                {submitting && (
                  <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                )}
                {submitting ? "Redirecting..." : "Proceed to Stripe"}
              </button>
            </div>
          </form>
        </div>
      )}
    </motion.div>
  );
}
