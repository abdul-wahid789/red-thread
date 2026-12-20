"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { FieldShake } from "@/components/motion/FieldShake";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

import { signInSchema, type SignInValues } from "./auth-forms.types";

const inputClass = cn(
  "h-11 rounded-md border-line bg-paper px-3 text-[16px] text-ink placeholder:text-ink-muted/55 md:text-[15px]",
  "focus-visible:border-thread focus-visible:ring-thread/20"
);

const primaryButtonClass = cn(
  "h-11 w-full rounded-full bg-thread px-4 text-sm font-medium tracking-[-0.005em] text-white",
  "hover:bg-thread-deep active:bg-thread-deep",
  "focus-visible:border-thread focus-visible:ring-2 focus-visible:ring-thread focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
);

const googleButtonClass = cn(
  "h-11 w-full rounded-full border-line bg-paper px-4 text-sm font-medium tracking-[-0.005em] text-ink",
  "hover:border-ink/20 hover:bg-ink/5",
  "focus-visible:border-ink focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
);

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <div
      id={id}
      role="alert"
      className={cn(
        "grid text-sm text-destructive transition-[grid-template-rows] duration-200 ease-out motion-reduce:transition-none",
        message ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      )}
    >
      <span className="overflow-hidden">
        <span className="block pt-1.5">{message}</span>
      </span>
    </div>
  );
}

export function SignInForm() {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const [googlePending, setGooglePending] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, submitCount },
  } = useForm<SignInValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: SignInValues) => {
    setFormError(null);
    const { error } = await authClient.signIn.email({
      email: values.email,
      password: values.password,
    });
    if (error) {
      setFormError(error.message ?? "Unable to sign in. Try again.");
      return;
    }
    router.push("/");
  };

  const handleGoogle = async () => {
    setFormError(null);
    setGooglePending(true);
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });
    if (error) {
      setFormError(error.message ?? "Unable to continue with Google.");
      setGooglePending(false);
    }
  };

  const busy = isSubmitting || googlePending;

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
    >
      <Button
        type="button"
        variant="outline"
        className={googleButtonClass}
        disabled={busy}
        onClick={() => void handleGoogle()}
      >
        {googlePending ? "Redirecting to Google..." : "Continue with Google"}
      </Button>

      <div className="flex items-center gap-3" aria-hidden="true">
        <span className="h-px flex-1 bg-line" />
        <span className="text-xs font-medium text-ink-muted">or</span>
        <span className="h-px flex-1 bg-line" />
      </div>

      {formError ? (
        <p
          role="alert"
          className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2.5 text-sm leading-5 text-destructive"
        >
          {formError}
        </p>
      ) : null}

      <div>
        <Label htmlFor="signin-email" className="mb-1.5 text-ink">
          Email
        </Label>
        <FieldShake
          shakeKey={
            errors.email
              ? `${submitCount}:${errors.email.message ?? "invalid"}`
              : null
          }
        >
          <Input
            id="signin-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "signin-email-error" : undefined}
            className={inputClass}
            {...register("email")}
          />
        </FieldShake>
        <FieldError id="signin-email-error" message={errors.email?.message} />
      </div>

      <div>
        <Label htmlFor="signin-password" className="mb-1.5 text-ink">
          Password
        </Label>
        <FieldShake
          shakeKey={
            errors.password
              ? `${submitCount}:${errors.password.message ?? "invalid"}`
              : null
          }
        >
          <Input
            id="signin-password"
            type="password"
            autoComplete="current-password"
            placeholder="Your password"
            aria-invalid={errors.password ? true : undefined}
            aria-describedby={
              errors.password ? "signin-password-error" : undefined
            }
            className={inputClass}
            {...register("password")}
          />
        </FieldShake>
        <FieldError
          id="signin-password-error"
          message={errors.password?.message}
        />
      </div>

      <Button
        type="submit"
        className={primaryButtonClass}
        disabled={busy}
      >
        {isSubmitting ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
}
