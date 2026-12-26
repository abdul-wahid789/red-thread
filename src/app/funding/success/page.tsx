"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/navbar";
import { verifyFundingSession, type FundRecord } from "@/lib/api/funding";
import { useSession } from "@/lib/auth-client";

function PaymentSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id") ?? "";
  const { data: session, isPending } = useSession();
  const user = session?.user;

  const [record, setRecord] = useState<FundRecord | null>(null);
  const [error, setError] = useState("");
  const [verifying, setVerifying] = useState(true);

  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/login");
    }
  }, [isPending, user, router]);

  useEffect(() => {
    if (isPending || !user) return;
    if (!sessionId) {
      return;
    }

    let cancelled = false;

    verifyFundingSession(sessionId)
      .then((data) => {
        if (!cancelled) setRecord(data);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Could not verify payment."
          );
        }
      })
      .finally(() => {
        if (!cancelled) setVerifying(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isPending, user, sessionId]);

  const missingSessionId = !sessionId;

  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center gap-5 rounded-xl border border-line bg-paper p-8 text-center">
      {missingSessionId ? (
        <>
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-thread-soft text-thread">
            <XCircle className="size-6" aria-hidden="true" />
          </span>
          <h1 className="text-xl font-semibold text-ink">
            Missing Payment Session
          </h1>
          <p className="text-sm text-ink-muted">
            No Stripe session ID was found in the URL.
          </p>
          <Link
            href="/dashboard/funding"
            className="inline-flex h-10 items-center rounded-md bg-ink px-5 text-sm font-medium text-paper hover:opacity-90"
          >
            Back to Funding
          </Link>
        </>
      ) : isPending || verifying ? (
        <>
          <Loader2
            className="size-10 animate-spin text-thread"
            aria-hidden="true"
          />
          <h1 className="text-lg font-semibold text-ink">
            Verifying Stripe Payment...
          </h1>
          <p className="text-sm text-ink-muted">
            Please wait while we confirm your contribution.
          </p>
        </>
      ) : error || !record ? (
        <>
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-thread-soft text-thread">
            <XCircle className="size-6" aria-hidden="true" />
          </span>
          <h1 className="text-xl font-semibold text-ink">
            Verification Failed
          </h1>
          <p className="text-sm text-ink-muted">
            {error || "We could not confirm this payment."}
          </p>
          <Link
            href="/dashboard/funding"
            className="inline-flex h-10 items-center rounded-md bg-thread px-5 text-sm font-medium text-on-thread hover:bg-thread-deep"
          >
            Return to Funding
          </Link>
        </>
      ) : (
        <>
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-success/10 text-success">
            <CheckCircle2 className="size-6" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-xl font-semibold text-ink">
              Payment Successful
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              Thank you for supporting RedThread blood dispatch.
            </p>
          </div>

          <div className="w-full rounded-lg border border-line bg-surface p-4 text-left">
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink-muted">Amount</span>
              <span className="font-mono font-semibold text-success">
                ৳ {record.amount.toLocaleString()} BDT
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between text-xs">
              <span className="text-ink-muted">Contributor</span>
              <span className="font-medium text-ink">{record.userName}</span>
            </div>
          </div>

          <div className="flex w-full flex-col gap-2 sm:flex-row">
            <Link
              href="/dashboard/funding"
              className="inline-flex h-10 flex-1 items-center justify-center rounded-md bg-thread px-4 text-sm font-medium text-on-thread hover:bg-thread-deep"
            >
              View Funding
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex h-10 flex-1 items-center justify-center rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-paper"
            >
              Overview
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default function FundingSuccessPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <Suspense
          fallback={
            <div className="flex items-center gap-2 text-sm text-ink-muted">
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Loading...
            </div>
          }
        >
          <PaymentSuccessContent />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
