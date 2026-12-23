import Link from "next/link";
import { XCircle } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/navbar";

export default function FundingCancelPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="mx-auto flex w-full max-w-md flex-col items-center gap-5 rounded-xl border border-line bg-paper p-8 text-center">
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-thread-soft text-thread">
            <XCircle className="size-6" aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-xl font-semibold text-ink">
              Payment Canceled or Failed
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              Your Stripe payment was not completed and no amount was charged.
            </p>
          </div>

          <div className="flex w-full flex-col gap-2 sm:flex-row">
            <Link
              href="/dashboard/funding"
              className="inline-flex h-10 flex-1 items-center justify-center rounded-md bg-thread px-4 text-sm font-medium text-on-thread hover:bg-thread-deep"
            >
              Try Again
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex h-10 flex-1 items-center justify-center rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-paper"
            >
              Back to Overview
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
