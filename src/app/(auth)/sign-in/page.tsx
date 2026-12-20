import type { Metadata } from "next";
import Link from "next/link";

import { SignInForm } from "@/components/auth/SignInForm";

export const metadata: Metadata = {
  title: "Sign in — RedThread",
  description: "Sign in to RedThread with email or Google.",
};

export default function SignInPage() {
  return (
    <main
      id="main-content"
      className="flex flex-1 items-center justify-center bg-surface px-5 py-12 sm:px-6 lg:py-20"
    >
      <div className="w-full max-w-md">
        <div className="rounded-xl border border-line bg-paper p-6 sm:p-8">
          <h1 className="text-[2rem] leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
            Sign in
          </h1>
          <p className="mt-2 text-[15px] leading-[1.6] text-ink-muted">
            Welcome back. Continue with Google or your email and password.
          </p>
          <div className="mt-7">
            <SignInForm />
          </div>
        </div>
        <p className="mt-5 text-center text-sm text-ink-muted">
          New to RedThread?{" "}
          <Link
            href="/sign-up"
            className="rounded-sm font-medium text-ink underline decoration-ink/45 decoration-1 underline-offset-4 transition-colors hover:decoration-ink focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none motion-reduce:transition-none"
          >
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}
