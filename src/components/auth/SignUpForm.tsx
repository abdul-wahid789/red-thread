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

import { signUpSchema, type SignUpValues } from "./auth-forms.types";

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

export function SignUpForm() {
  const router = useRouter();
  const [formError, setFormError] = useState<string | null>(null);
  const [googlePending, setGooglePending] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, submitCount },
  } = useForm<SignUpValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (values: SignUpValues) => {
    setFormError(null);
    const { error } = await authClient.signUp.email({
      name: values.name,
      email: values.email,
      password: values.password,
    });
    if (error) {
      setFormError(error.message ?? "Unable to create your account.");
      return;
    }
    reset();
    router.push("/sign-in");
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
  const shakeKeyFor = (message?: string) =>
    message ? `${submitCount}:${message}` : null;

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
        <Label htmlFor="signup-name" className="mb-1.5 text-ink">
          Name
        </Label>
        <FieldShake shakeKey={shakeKeyFor(errors.name?.message)}>
          <Input
            id="signup-name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "signup-name-error" : undefined}
            className={inputClass}
            {...register("name")}
          />
        </FieldShake>
        <FieldError id="signup-name-error" message={errors.name?.message} />
      </div>

      <div>
        <Label htmlFor="signup-email" className="mb-1.5 text-ink">
          Email
        </Label>
        <FieldShake shakeKey={shakeKeyFor(errors.email?.message)}>
          <Input
            id="signup-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "signup-email-error" : undefined}
            className={inputClass}
            {...register("email")}
          />
        </FieldShake>
        <FieldError id="signup-email-error" message={errors.email?.message} />
      </div>

      <div>
        <Label htmlFor="signup-password" className="mb-1.5 text-ink">
          Password
        </Label>
        <FieldShake shakeKey={shakeKeyFor(errors.password?.message)}>
          <Input
            id="signup-password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            aria-invalid={errors.password ? true : undefined}
            aria-describedby={
              errors.password ? "signup-password-error" : undefined
            }
            className={inputClass}
            {...register("password")}
          />
        </FieldShake>
        <FieldError
          id="signup-password-error"
          message={errors.password?.message}
        />
      </div>

      <div>
        <Label htmlFor="signup-confirm-password" className="mb-1.5 text-ink">
          Confirm password
        </Label>
        <FieldShake shakeKey={shakeKeyFor(errors.confirmPassword?.message)}>
          <Input
            id="signup-confirm-password"
            type="password"
            autoComplete="new-password"
            placeholder="Re-enter your password"
            aria-invalid={errors.confirmPassword ? true : undefined}
            aria-describedby={
              errors.confirmPassword
                ? "signup-confirm-password-error"
                : undefined
            }
            className={inputClass}
            {...register("confirmPassword")}
          />
        </FieldShake>
        <FieldError
          id="signup-confirm-password-error"
          message={errors.confirmPassword?.message}
        />
      </div>

      <Button
        type="submit"
        className={primaryButtonClass}
        disabled={busy}
      >
        {isSubmitting ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
}
