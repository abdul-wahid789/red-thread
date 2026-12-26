"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowDown,
  CheckCircle2,
  CreditCard,
  HeartHandshake,
  Loader2,
  Plus,
  Search,
  ShieldCheck,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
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

const quickTiers = [
  {
    amount: 100,
    title: "Emergency SMS Dispatch",
    description: "Funds instant donor matching alerts for urgent requests",
  },
  {
    amount: 500,
    title: "Subsidized Lab Screening",
    description: "Supports compatibility & safety testing for patients",
  },
  {
    amount: 1000,
    title: "Cold-Chain Carrier Kit",
    description: "Equips regional volunteers with temperature-safe boxes",
  },
  {
    amount: 2500,
    title: "Inter-District Blood Transfer",
    description: "Covers urgent highway courier blood unit deliveries",
  },
] as const;

const PAGE_SIZE = 6;

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function FundingView() {
  const [items, setItems] = useState<FundRecord[]>([]);
  const [totalBdt, setTotalBdt] = useState(0);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [amount, setAmount] = useState("500");
  const [submitting, setSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);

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
            err instanceof Error
              ? err.message
              : "Failed to load funding records."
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

  const uniqueContributors = useMemo(
    () => new Set(items.map((i) => i.userEmail || i.userName)).size,
    [items]
  );

  const avgContribution =
    items.length > 0 ? Math.round(totalBdt / items.length) : 0;

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.userName.toLowerCase().includes(q) ||
        i.userEmail.toLowerCase().includes(q) ||
        i._id.toLowerCase().includes(q)
    );
  }, [items, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filteredItems.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const openModalWithAmount = (val: number) => {
    setAmount(String(val));
    setModalOpen(true);
  };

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

  const allocations = [
    {
      label: "Cold-Chain Blood Transport",
      percent: 45,
      amountBdt: Math.round(totalBdt * 0.45),
      barClass: "bg-thread",
      dotClass: "bg-thread",
      note: "Temperature-controlled carrier boxes, gel packs, and urgent courier dispatch.",
    },
    {
      label: "Subsidized Lab Cross-Matching",
      percent: 35,
      amountBdt: Math.round(totalBdt * 0.35),
      barClass: "bg-sky-600",
      dotClass: "bg-sky-600",
      note: "Rapid infectious-disease screening and compatibility testing for patients.",
    },
    {
      label: "24/7 Volunteer Dispatch & Alerts",
      percent: 20,
      amountBdt: totalBdt - Math.round(totalBdt * 0.45) - Math.round(totalBdt * 0.35),
      barClass: "bg-emerald-600",
      dotClass: "bg-emerald-600",
      note: "Emergency coordination hotline and verified donor matching tooling.",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col gap-6"
    >
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B1120] p-6 text-white shadow-sm sm:p-8">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_90%_at_90%_15%,rgba(185,28,28,0.52),transparent_70%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-slate-200 uppercase">
              <ShieldCheck className="size-3.5 text-emerald-400" />
              100% Public Ledger · Stripe Verified
            </span>

            <h1 className="text-2xl leading-[1.15] font-semibold tracking-[-0.025em] text-white sm:text-3xl lg:text-4xl">
              Fund Emergency Blood Logistics
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-slate-300">
              Every contribution in BDT directly finances cold-chain blood
              transport kits, subsidized lab cross-matching, and 24/7 volunteer
              dispatch across Bangladesh.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="uiverse-btn-shine inline-flex h-10 items-center gap-2 rounded-lg bg-[#DC2626] px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#B91C1C]"
              >
                <CreditCard className="size-4" aria-hidden="true" />
                Give Fund via Stripe
              </button>
              <a
                href="#funding-ledger"
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-4 text-sm font-medium text-white transition-colors hover:bg-white/20"
              >
                See Funding Ledger
                <ArrowDown className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Live Summary Card */}
          <div className="rounded-xl border border-white/20 bg-white p-5 text-slate-900 shadow-xl lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold tracking-wider text-red-700 uppercase">
                Verified Network Pool
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                <CheckCircle2 className="size-3" />
                Stripe BDT
              </span>
            </div>

            {loading ? (
              <div className="mt-4 space-y-3">
                <Skeleton className="h-9 w-40 bg-slate-200" />
                <Skeleton className="h-2 w-full bg-slate-200" />
                <Skeleton className="h-10 w-full bg-slate-200" />
              </div>
            ) : (
              <>
                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <p className="text-3xl font-bold tracking-[-0.03em] text-slate-900 tabular-nums">
                    <AnimatedNumber value={totalBdt} prefix="৳ " />
                  </p>
                  <span className="text-xs font-medium text-slate-500">
                    Total Raised
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3 border-t border-slate-200 pt-4">
                  <div>
                    <p className="text-base font-bold text-slate-900 tabular-nums">
                      {uniqueContributors}
                    </p>
                    <p className="text-[11px] text-slate-500">Contributors</p>
                  </div>
                  <div>
                    <p className="text-base font-bold text-slate-900 tabular-nums">
                      {items.length}
                    </p>
                    <p className="text-[11px] text-slate-500">Transactions</p>
                  </div>
                  <div>
                    <p className="text-base font-bold text-emerald-600">
                      100%
                    </p>
                    <p className="text-[11px] text-slate-500">Verified</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* 3 Real KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center justify-between rounded-xl border border-line bg-paper p-5">
          <div>
            <p className="text-xs font-medium text-ink-muted uppercase">
              Total Contributions
            </p>
            <div className="mt-1.5 text-2xl font-semibold text-ink tabular-nums">
              {loading ? (
                <Skeleton className="h-7 w-24" />
              ) : (
                <AnimatedNumber value={totalBdt} prefix="৳ " />
              )}
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              Verified Stripe BDT ledger
            </p>
          </div>
          <span className="inline-flex size-10 items-center justify-center rounded-lg bg-thread-soft text-thread">
            <HeartHandshake className="size-5" aria-hidden="true" />
          </span>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-line bg-paper p-5">
          <div>
            <p className="text-xs font-medium text-ink-muted uppercase">
              Unique Supporters
            </p>
            <div className="mt-1.5 text-2xl font-semibold text-ink tabular-nums">
              {loading ? (
                <Skeleton className="h-7 w-16" />
              ) : (
                <AnimatedNumber value={uniqueContributors} />
              )}
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              Active community donors
            </p>
          </div>
          <span className="inline-flex size-10 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400">
            <Users className="size-5" aria-hidden="true" />
          </span>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-line bg-paper p-5">
          <div>
            <p className="text-xs font-medium text-ink-muted uppercase">
              Avg. Contribution
            </p>
            <div className="mt-1.5 text-2xl font-semibold text-ink tabular-nums">
              {loading ? (
                <Skeleton className="h-7 w-20" />
              ) : (
                <AnimatedNumber value={avgContribution} prefix="৳ " />
              )}
            </div>
            <p className="mt-1 text-xs text-ink-muted">
              Zero platform overhead
            </p>
          </div>
          <span className="inline-flex size-10 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="size-5" aria-hidden="true" />
          </span>
        </div>
      </div>

      {/* Transparency Allocation + Direct Impact Tiers */}
      {/* <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="flex flex-col justify-between gap-5 rounded-xl border border-line bg-paper p-6 lg:col-span-7">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-thread uppercase">
              Financial Transparency
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-[-0.02em] text-ink">
              Where every contribution goes
            </h2>
            <p className="mt-1 text-xs text-ink-muted">
              Breakdown of the ৳ {totalBdt.toLocaleString()} verified pool across
              RedThread&apos;s three core dispatch operations.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            {allocations.map((alloc) => (
              <div key={alloc.label} className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-2 font-semibold text-ink">
                    <span className={`size-2 rounded-full ${alloc.dotClass}`} />
                    {alloc.label}
                  </span>
                  <span className="font-mono font-semibold text-ink tabular-nums">
                    {alloc.percent}% · ৳ {alloc.amountBdt.toLocaleString()}
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-surface">
                  <div
                    className={`h-full rounded-full ${alloc.barClass}`}
                    style={{ width: `${alloc.percent}%` }}
                  />
                </div>
                <p className="text-xs text-ink-muted">{alloc.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4 rounded-xl border border-line bg-paper p-6 lg:col-span-5">
          <div>
            <p className="text-[11px] font-semibold tracking-wider text-thread uppercase">
              Direct Impact Tiers
            </p>
            <h2 className="mt-1 text-xl font-semibold tracking-[-0.02em] text-ink">
              Choose what your gift funds
            </h2>
            <p className="mt-1 text-xs text-ink-muted">
              Select any tier below to open Stripe Checkout pre-filled in BDT.
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            {quickTiers.map((tier) => (
              <button
                key={tier.amount}
                type="button"
                onClick={() => openModalWithAmount(tier.amount)}
                className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-surface p-3.5 text-left transition-all hover:border-thread hover:bg-paper"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink group-hover:text-thread">
                    {tier.title}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    {tier.description}
                  </p>
                </div>
                <span className="shrink-0 rounded-md border border-thread/30 bg-thread-soft px-2.5 py-1 font-mono text-xs font-semibold text-thread-ink">
                  ৳ {tier.amount.toLocaleString()}
                </span>
              </button>
            ))}
          </div>
        </section>
      </div> */}

      {/* Community Funding Ledger */}
      <section
        id="funding-ledger"
        className="flex flex-col gap-4 rounded-xl border border-line bg-paper p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-ink">
              Community Funding Ledger
            </h2>
            <p className="text-xs text-ink-muted">
              Live record of verified Stripe BDT contributions ({items.length}{" "}
              total)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Filter contributor..."
                className="h-9 w-48 rounded-lg border border-line bg-surface pr-3 pl-8 text-xs text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-paper focus:outline-none sm:w-56"
              />
            </div>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0B1120] px-3.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:bg-thread"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              Give Fund
            </button>
          </div>
        </div>

        {loading ? (
          <div className="divide-y divide-line rounded-lg border border-line">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-4 px-4 py-4"
              >
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-24" />
              </div>
            ))}
          </div>
        ) : pageItems.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-line bg-surface p-10 text-center">
            <HeartHandshake
              className="size-8 text-ink-muted"
              aria-hidden="true"
            />
            <p className="text-sm font-semibold text-ink">
              {items.length === 0
                ? "No funding records yet"
                : "No matching contributors found"}
            </p>
            <p className="max-w-sm text-xs text-ink-muted">
              {items.length === 0
                ? "Be the first to contribute to RedThread emergency blood dispatch."
                : "Try clearing your search filter."}
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto rounded-lg border border-line">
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
                    <th className="px-4 py-3 text-xs font-medium tracking-wider text-ink-muted uppercase">
                      Reference
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium tracking-wider text-ink-muted uppercase">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {pageItems.map((fund) => (
                    <tr key={fund._id} className="hover:bg-surface/60">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-thread-soft font-mono text-xs font-semibold text-thread-ink">
                            {getInitials(fund.userName)}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-ink">
                              {fund.userName}
                            </p>
                            <p className="truncate font-mono text-[11px] text-ink-muted">
                              {fund.userEmail}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 font-mono text-sm font-semibold text-ink tabular-nums">
                        ৳ {fund.amount.toLocaleString()}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-ink-muted tabular-nums">
                        {new Date(fund.createdAt).toLocaleDateString("en-GB", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>
                      <td className="px-4 py-3.5 font-mono text-xs text-ink-muted">
                        #RT-{fund._id.slice(-4).toUpperCase()}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                          Succeeded
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-ink-muted">
                <span>
                  Page {safePage} of {totalPages} ({filteredItems.length}{" "}
                  contributions)
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="h-8 rounded-md border border-line bg-surface px-3 font-medium text-ink hover:border-ink disabled:opacity-50"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    className="h-8 rounded-md border border-line bg-surface px-3 font-medium text-ink hover:border-ink disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </section>

      {/* Give Fund Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-xs"
          onClick={() => setModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="flex w-full max-w-md flex-col gap-5 rounded-xl border border-line bg-paper p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-ink">
                  Contribute via Stripe
                </h2>
                <p className="mt-1 text-xs text-ink-muted">
                  Choose or enter an amount in BDT. Minimum 50 BDT.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close funding modal"
                className="inline-flex size-8 items-center justify-center rounded-md text-ink-muted hover:bg-surface hover:text-ink"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleCheckout} className="flex flex-col gap-4">
              <div className="grid grid-cols-4 gap-2">
                {presetAmounts.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setAmount(String(preset))}
                    className={cn(
                      "h-9 rounded-md border font-mono text-xs font-medium transition-colors",
                      amount === String(preset)
                        ? "border-thread bg-thread-soft text-thread-ink"
                        : "border-line bg-surface text-ink hover:border-ink"
                    )}
                  >
                    ৳{preset}
                  </button>
                ))}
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
                  step={1}
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="h-10 rounded-md border border-line bg-surface px-3 font-mono text-sm text-ink focus:border-ink focus:bg-paper focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="h-9 rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-paper"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex h-9 items-center gap-2 rounded-md bg-thread px-4 text-sm font-medium text-on-thread hover:bg-thread-deep disabled:opacity-50"
                >
                  {submitting && (
                    <Loader2
                      className="size-3.5 animate-spin"
                      aria-hidden="true"
                    />
                  )}
                  Continue to Stripe
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </motion.div>
  );
}
