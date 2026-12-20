import type { Metadata } from "next";
import Link from "next/link";

import { SignUpForm } from "@/components/auth/SignUpForm";

export const metadata: Metadata = {
  title: "Create your account — RedThread",
  description: "Join RedThread as a donor with your email or Google account.",
};

export default function SignUpPage() {
  return (
    <main
      id="main-content"
      className="flex flex-1 items-center justify-center bg-surface px-5 py-12 sm:px-6 lg:py-20"
    >
      <div className="w-full max-w-md">
        <div className="rounded-xl border border-line bg-paper p-6 sm:p-8">
          <h1 className="text-[2rem] leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
            Create your account
          </h1>
          <p className="mt-2 text-[15px] leading-[1.6] text-ink-muted">
            Join as a donor with Google or your email. No email confirmation is
            needed.
          </p>
          <div className="mt-7">
            <SignUpForm />
          </div>
        </div>
        <p className="mt-5 text-center text-sm text-ink-muted">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="rounded-sm font-medium text-ink underline decoration-ink/45 decoration-1 underline-offset-4 transition-colors hover:decoration-ink focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none motion-reduce:transition-none"
          >
            Sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
