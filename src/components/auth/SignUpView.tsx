"use client";

import Link from "next/link";
import type {
  ComponentProps,
  ComponentType,
  FormEventHandler,
  ReactNode,
} from "react";
import { ArrowRight, Lock, Mail, User } from "lucide-react";

import { cn } from "@/lib/utils";

export type SignUpViewProps = {
  onSubmit?: FormEventHandler<HTMLFormElement>;
  onGoogleSignIn?: () => void;
  nameInputProps?: ComponentProps<"input">;
  emailInputProps?: ComponentProps<"input">;
  passwordInputProps?: ComponentProps<"input">;
  confirmPasswordInputProps?: ComponentProps<"input">;
  nameError?: string;
  emailError?: string;
  passwordError?: string;
  confirmPasswordError?: string;
  formError?: string | null;
  isSubmitting?: boolean;
  isGooglePending?: boolean;
  signInHref?: string;
};

type FieldIcon = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

type FieldProps = {
  id: string;
  label: string;
  icon: FieldIcon;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  error?: string;
  inputProps?: ComponentProps<"input">;
  labelAction?: ReactNode;
};

const primaryButtonClass = cn(
  "group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-thread px-5 text-sm font-medium tracking-[-0.005em] text-white",
  "transition-colors duration-150 ease-out motion-reduce:transition-none",
  "hover:bg-thread-deep active:bg-thread-deep",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-thread focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
  "disabled:pointer-events-none disabled:opacity-60"
);

const googleButtonClass = cn(
  "inline-flex h-11 w-full items-center justify-center gap-2.5 rounded-full border border-line bg-paper px-4 text-sm font-medium tracking-[-0.005em] text-ink",
  "transition-colors duration-150 ease-out motion-reduce:transition-none",
  "hover:border-ink/20 hover:bg-ink/[0.03]",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
  "disabled:pointer-events-none disabled:opacity-60"
);

const inputClass = cn(
  "h-11 w-full rounded-md border border-line bg-paper pr-3.5 pl-10 text-base text-ink placeholder:text-ink-muted/85",
  "transition-[border-color,box-shadow] duration-150 ease-out motion-reduce:transition-none",
  "hover:border-ink/25",
  "focus:border-thread focus:ring-2 focus:ring-thread/20 focus:outline-none",
  "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/15",
  "disabled:cursor-not-allowed disabled:bg-surface disabled:text-ink-muted",
  "md:text-[15px]"
);

const footerLinkClass = cn(
  "inline-block -my-2.5 rounded-sm py-2.5 font-medium text-ink underline decoration-ink/40 decoration-1 underline-offset-4",
  "transition-colors duration-150 ease-out motion-reduce:transition-none",
  "hover:decoration-ink",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
);

function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8.5 21.75C13.5 21.75 14.25 10.25 23.5 10.25"
        className="stroke-thread"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="7.5" cy="21.75" r="3.75" className="fill-ink" />
      <circle
        cx="24.5"
        cy="10.25"
        r="3.5"
        className="stroke-ink"
        strokeWidth="2.25"
      />
    </svg>
  );
}

function GoogleGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="size-[18px] shrink-0 fill-current"
    >
      <path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.344-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989H12.24z" />
    </svg>
  );
}

function MatchThreadGraphic() {
  return (
    <svg
      viewBox="0 0 440 240"
      fill="none"
      aria-hidden="true"
      className="h-auto w-full max-w-[28rem]"
    >
      <text
        x="132"
        y="38"
        textAnchor="middle"
        className="fill-ink-muted text-[13px] font-medium"
      >
        Blood group
      </text>
      <text
        x="220"
        y="38"
        textAnchor="middle"
        className="fill-ink-muted text-[13px] font-medium"
      >
        District
      </text>
      <text
        x="308"
        y="38"
        textAnchor="middle"
        className="fill-ink-muted text-[13px] font-medium"
      >
        Upazila
      </text>

      <line x1="132" y1="56" x2="132" y2="214" className="stroke-line" />
      <line x1="220" y1="56" x2="220" y2="214" className="stroke-line" />
      <line x1="308" y1="56" x2="308" y2="214" className="stroke-line" />

      <circle cx="36" cy="138" r="34" className="stroke-line" />
      <path
        d="M58 138C92 138 100 102 132 102C164 102 172 174 220 174C268 174 272 106 308 106C344 106 352 138 386 138"
        className="stroke-thread"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      <circle cx="132" cy="102" r="4.5" className="fill-paper stroke-ink" strokeWidth="1.4" />
      <circle cx="220" cy="174" r="4.5" className="fill-paper stroke-ink" strokeWidth="1.4" />
      <circle cx="308" cy="106" r="4.5" className="fill-paper stroke-ink" strokeWidth="1.4" />

      <circle cx="36" cy="138" r="22" className="fill-ink" />
      <circle cx="404" cy="138" r="18" className="fill-paper stroke-ink" strokeWidth="2.4" />
    </svg>
  );
}

function Field({
  id,
  label,
  icon: Icon,
  type = "text",
  autoComplete,
  placeholder,
  error,
  inputProps,
  labelAction,
}: FieldProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label
          htmlFor={id}
          className="text-[13px] leading-5 font-medium text-ink"
        >
          {label}
        </label>
        {labelAction}
      </div>
      <div className="group relative mt-1.5">
        <Icon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink-muted transition-colors duration-150 group-focus-within:text-ink motion-reduce:transition-none"
        />
        <input
          {...inputProps}
          id={id}
          type={inputProps?.type ?? type}
          placeholder={inputProps?.placeholder ?? placeholder}
          autoComplete={inputProps?.autoComplete ?? autoComplete}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(inputClass, inputProps?.className)}
        />
      </div>
      <div
        id={`${id}-error`}
        role={error ? "alert" : undefined}
        className={cn(
          "grid text-[13px] leading-5 text-destructive transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none",
          error ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <span className="min-h-0 overflow-hidden">
          {error ? <span className="block pt-1.5">{error}</span> : null}
        </span>
      </div>
    </div>
  );
}

export function SignUpView({
  onSubmit,
  onGoogleSignIn,
  nameInputProps,
  emailInputProps,
  passwordInputProps,
  confirmPasswordInputProps,
  nameError,
  emailError,
  passwordError,
  confirmPasswordError,
  formError,
  isSubmitting = false,
  isGooglePending = false,
  signInHref = "/sign-in",
}: SignUpViewProps) {
  const busy = isSubmitting || isGooglePending;

  return (
    <main
      id="main-content"
      className="flex flex-1 flex-col bg-surface lg:grid lg:grid-cols-2"
    >
      <section
        aria-label="About RedThread"
        className="flex border-b border-line bg-surface px-5 pt-9 pb-8 sm:px-8 sm:pt-10 sm:pb-9 lg:border-r lg:border-b-0 lg:px-0 lg:py-0"
      >
        <div className="mx-auto flex w-full max-w-[25rem] flex-col lg:max-w-[36rem] lg:px-12 lg:py-14 xl:max-w-[39rem] xl:px-16 xl:py-20">
          <div className="hidden items-center gap-2.5 lg:flex">
            <BrandMark className="size-7" />
            <span className="text-[17px] leading-none font-semibold tracking-[-0.02em] text-ink">
              RedThread
            </span>
            <span
              aria-hidden="true"
              className="mx-1.5 h-5 w-px shrink-0 bg-line"
            />
            <span className="text-xs leading-none font-medium tracking-[0.01em] text-ink-muted">
              Donors across Bangladesh
            </span>
          </div>

          <div
            aria-hidden="true"
            className="hidden flex-1 items-center py-8 lg:flex"
          >
            <MatchThreadGraphic />
          </div>

          <div>
            <p className="text-[1.5rem] leading-[1.12] font-semibold tracking-[-0.03em] text-ink sm:text-[2rem] lg:text-[2.25rem] lg:leading-[1.1] xl:text-[2.5rem]">
              <span className="block">Connected by kindness.</span>
              <span className="block">Bound by life.</span>
            </p>
            <p className="mt-3 max-w-[44ch] text-sm leading-[1.6] text-pretty text-ink-muted lg:mt-4 lg:text-[15px]">
              One request at a time. Donors are matched by blood group, district
              and upazila, then one accountable donor pledges to help.
            </p>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="signup-heading"
        className="flex flex-1 flex-col bg-paper px-5 py-10 sm:px-8 sm:py-12 lg:px-0 lg:py-0"
      >
        <div className="flex w-full flex-1 flex-col justify-center lg:mx-auto lg:max-w-[36rem] lg:px-12 lg:py-14 xl:max-w-[39rem] xl:px-16 xl:py-20">
          <div className="mx-auto w-full max-w-[25rem] lg:mx-0">
            <h1
              id="signup-heading"
              className="text-[2rem] leading-[1.1] font-semibold tracking-[-0.025em] text-ink"
            >
              Create your account
            </h1>
            <p className="mt-2.5 max-w-[36ch] text-[15px] leading-[1.6] text-ink-muted">
              Join RedThread as a donor with Google or your email and password.
            </p>

            <form
              noValidate
              aria-busy={busy || undefined}
              onSubmit={(event) => {
                if (onSubmit) {
                  onSubmit(event);
                } else {
                  event.preventDefault();
                }
              }}
              className="mt-8 space-y-5"
            >
              <button
                type="button"
                onClick={onGoogleSignIn}
                disabled={busy}
                className={googleButtonClass}
              >
                <GoogleGlyph />
                <span>
                  {isGooglePending
                    ? "Redirecting to Google..."
                    : "Continue with Google"}
                </span>
              </button>

              <div className="flex items-center gap-3" aria-hidden="true">
                <span className="h-px flex-1 bg-line" />
                <span className="text-xs leading-none font-medium text-ink-muted">
                  or continue with email
                </span>
                <span className="h-px flex-1 bg-line" />
              </div>

              {formError ? (
                <p
                  role="alert"
                  className="rounded-md border border-destructive/30 bg-destructive/[0.06] px-3 py-2.5 text-sm leading-5 text-destructive"
                >
                  {formError}
                </p>
              ) : null}

              <div className="space-y-4">
                <Field
                  id="signup-name"
                  label="Full name"
                  icon={User}
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  error={nameError}
                  inputProps={nameInputProps}
                />
                <Field
                  id="signup-email"
                  label="Email"
                  icon={Mail}
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  error={emailError}
                  inputProps={emailInputProps}
                />
                <Field
                  id="signup-password"
                  label="Password"
                  icon={Lock}
                  type="password"
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  error={passwordError}
                  inputProps={passwordInputProps}
                />
                <Field
                  id="signup-confirm-password"
                  label="Confirm password"
                  icon={Lock}
                  type="password"
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  error={confirmPasswordError}
                  inputProps={confirmPasswordInputProps}
                />
              </div>

              <button type="submit" disabled={busy} className={primaryButtonClass}>
                <span>
                  {isSubmitting ? "Creating account..." : "Create account"}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-150 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </button>
            </form>

            <p className="mt-7 text-center text-sm leading-6 text-ink-muted">
              Already have an account?{" "}
              <Link href={signInHref} className={footerLinkClass}>
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default SignUpView;
