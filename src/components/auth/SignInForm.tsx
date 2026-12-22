"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { notify } from "@/components/toast";
import { signIn } from "@/lib/auth-client";
import { GoogleAuthButton } from "./GoogleAuthButton";

interface FieldErrors {
  email?: string;
  password?: string;
}

const baseInputClass =
  "h-10 w-full rounded-md border bg-surface px-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:bg-paper focus:outline-none focus:ring-2";

const validInputClass = `${baseInputClass} border-line focus:border-ink focus:ring-ink/10`;
const errorInputClass = `${baseInputClass} border-thread focus:border-thread focus:ring-thread/15`;

function validateEmail(value: string): string | undefined {
  if (!value) return "Email address is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return "Enter a valid email address.";
  }
  return undefined;
}

function validateStrongPassword(value: string): string | undefined {
  if (!value) return "Password is required.";
  if (value.length < 8) return "Password must be at least 8 characters.";
  if (!/[A-Z]/.test(value)) return "Include at least one uppercase letter.";
  if (!/[a-z]/.test(value)) return "Include at least one lowercase letter.";
  if (!/[0-9]/.test(value)) return "Include at least one number.";
  if (!/[^A-Za-z0-9]/.test(value)) {
    return "Include at least one special character.";
  }
  return undefined;
}

const shakeTransition = { duration: 0.35, ease: "easeInOut" as const };

export function SignInForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [shakeCount, setShakeCount] = useState({ email: 0, password: 0 });

  const triggerShake = (nextErrors: FieldErrors) => {
    setErrors(nextErrors);
    setShakeCount((prev) => ({
      email: nextErrors.email ? prev.email + 1 : prev.email,
      password: nextErrors.password ? prev.password + 1 : prev.password,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedEmail = email.trim();
    const nextErrors: FieldErrors = {
      email: validateEmail(trimmedEmail),
      password: validateStrongPassword(password),
    };

    if (nextErrors.email || nextErrors.password) {
      triggerShake(nextErrors);
      notify.warning(nextErrors.email ?? nextErrors.password ?? "Check your inputs.");
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const { error } = await signIn.email({
        email: trimmedEmail,
        password,
        rememberMe,
      });

      if (error) {
        const message = error.message ?? "Invalid email or password.";
        triggerShake({ password: message });
        notify.error(message);
        return;
      }

      notify.success("Welcome back to RedThread.");
      router.push("/dashboard");
      router.refresh();
    } catch {
      notify.error("Unable to sign in right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold tracking-[-0.02em] text-ink">
          Welcome back to RedThread
        </h2>
        <p className="text-sm text-ink-muted">
          Sign in with your email and password to continue.
        </p>
      </div>

      <GoogleAuthButton label="Continue with Google" />

      <div className="flex items-center gap-3 text-[11px] font-medium tracking-wider text-ink-muted uppercase">
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
        or
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="login-email" className="text-xs font-medium text-ink">
            Email Address
          </label>
          <motion.div
            key={`email-${shakeCount.email}`}
            animate={shakeCount.email > 0 ? { x: [0, -6, 6, -4, 4, 0] } : undefined}
            transition={shakeTransition}
          >
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="farhana@redthread.org"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "login-email-error" : undefined}
              required
              className={errors.email ? errorInputClass : validInputClass}
            />
          </motion.div>
          <AnimatePresence initial={false}>
            {errors.email && (
              <motion.p
                id="login-email-error"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="text-xs font-medium text-thread"
              >
                {errors.email}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="login-password"
            className="text-xs font-medium text-ink"
          >
            Password
          </label>
          <motion.div
            key={`password-${shakeCount.password}`}
            animate={
              shakeCount.password > 0 ? { x: [0, -6, 6, -4, 4, 0] } : undefined
            }
            transition={shakeTransition}
            className="relative"
          >
            <input
              id="login-password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (errors.password) {
                  setErrors((prev) => ({ ...prev, password: undefined }));
                }
              }}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "login-password-error" : undefined
              }
              required
              className={`${
                errors.password ? errorInputClass : validInputClass
              } pr-10`}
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
          </motion.div>
          <AnimatePresence initial={false}>
            {errors.password && (
              <motion.p
                id="login-password-error"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15 }}
                className="text-xs font-medium text-thread"
              >
                {errors.password}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <label className="flex cursor-pointer items-center gap-2.5 text-xs text-ink-muted select-none">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="size-4 rounded border-line accent-thread"
          />
          Keep me signed in on this device
        </label>
      </div>

      <motion.button
        type="submit"
        disabled={submitting}
        whileTap={{ scale: 0.99 }}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-thread px-5 text-sm font-medium text-on-thread transition-colors hover:bg-thread-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-thread focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Signing In...
          </>
        ) : (
          <>
            Sign In to RedThread
            <ArrowRight className="size-4" aria-hidden="true" />
          </>
        )}
      </motion.button>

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
