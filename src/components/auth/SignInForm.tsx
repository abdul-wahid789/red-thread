"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff } from "lucide-react";

const inputClass =
  "h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:border-ink focus:bg-paper focus:outline-none focus:ring-2 focus:ring-ink/10";

export function SignInForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex flex-col gap-5"
      noValidate
    >
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold tracking-[-0.02em] text-ink">
          Welcome back to RedThread
        </h2>
        <p className="text-sm text-ink-muted">
          Sign in with your email and password to continue.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="login-email" className="text-xs font-medium text-ink">
            Email Address
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="farhana@redthread.org"
            required
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="login-password"
            className="text-xs font-medium text-ink"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              required
              className={`${inputClass} pr-10`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-ink-muted transition-colors hover:text-ink"
            >
              {showPassword ? (
                <EyeOff className="size-4" aria-hidden="true" />
              ) : (
                <Eye className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 text-xs text-ink-muted select-none">
          <input
            type="checkbox"
            defaultChecked
            className="size-4 rounded border-line accent-thread"
          />
          Keep me signed in on this device
        </label>
      </div>

      <button
        type="submit"
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-thread px-5 text-sm font-medium text-on-thread transition-colors hover:bg-thread-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-thread focus-visible:ring-offset-2"
      >
        Sign In to RedThread
        <ArrowRight className="size-4" aria-hidden="true" />
      </button>

      <p className="text-center text-xs text-ink-muted">
        New to RedThread?{" "}
        <Link
          href="/register"
          className="font-medium text-ink underline underline-offset-4 hover:text-thread"
        >
          Create an account
        </Link>
      </p>
    </form>
  );
}

