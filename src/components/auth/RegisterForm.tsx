"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { notify } from "@/components/toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { signUp } from "@/lib/auth-client";
import { districts, getUpazilasByDistrict } from "@/lib/geo/bangladesh";
import { AvatarUpload } from "./AvatarUpload";
import { GoogleAuthButton } from "./GoogleAuthButton";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

type FieldName =
  | "name"
  | "bloodGroup"
  | "email"
  | "phone"
  | "password"
  | "confirmPassword";

type FieldErrors = Partial<Record<FieldName, string>>;
type ShakeCounts = Record<FieldName, number>;

const initialShakes: ShakeCounts = {
  name: 0,
  bloodGroup: 0,
  email: 0,
  phone: 0,
  password: 0,
  confirmPassword: 0,
};

const baseFieldClass =
  "h-10 w-full rounded-md border bg-surface px-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:bg-paper focus:outline-none focus:ring-2";
const validFieldClass = `${baseFieldClass} border-line focus:border-ink focus:ring-ink/10`;
const errorFieldClass = `${baseFieldClass} border-thread focus:border-thread focus:ring-thread/15`;

const shakeTransition = { duration: 0.35, ease: "easeInOut" as const };

function validateEmail(value: string): string | undefined {
  if (!value) return "Email address is required.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return "Enter a valid email address.";
  }
  return undefined;
}

function validateStrongPassword(value: string): string | undefined {
  if (!value) return "Password is required.";
  if (value.length < 8) return "At least 8 characters required.";
  if (!/[A-Z]/.test(value)) return "Add at least one uppercase letter.";
  if (!/[a-z]/.test(value)) return "Add at least one lowercase letter.";
  if (!/[0-9]/.test(value)) return "Add at least one number.";
  if (!/[^A-Za-z0-9]/.test(value)) return "Add at least one special character.";
  return undefined;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.15 }}
          className="text-xs font-medium text-thread"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function getSafeCallbackUrl(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) {
    return "/dashboard";
  }
  return raw;
}

export function RegisterForm() {
  const searchParams = useSearchParams();
  const callbackUrl = getSafeCallbackUrl(searchParams.get("callbackUrl"));
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [district, setDistrict] = useState(districts[0]);
  const [upazila, setUpazila] = useState(
    () => getUpazilasByDistrict(districts[0])[0] ?? ""
  );
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [shakeCount, setShakeCount] = useState<ShakeCounts>(initialShakes);

  const upazilas = getUpazilasByDistrict(district);

  const clearError = (field: FieldName) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const triggerShake = (nextErrors: FieldErrors) => {
    setErrors(nextErrors);
    setShakeCount((prev) => ({
      name: nextErrors.name ? prev.name + 1 : prev.name,
      bloodGroup: nextErrors.bloodGroup ? prev.bloodGroup + 1 : prev.bloodGroup,
      email: nextErrors.email ? prev.email + 1 : prev.email,
      phone: nextErrors.phone ? prev.phone + 1 : prev.phone,
      password: nextErrors.password ? prev.password + 1 : prev.password,
      confirmPassword: nextErrors.confirmPassword
        ? prev.confirmPassword + 1
        : prev.confirmPassword,
    }));
  };

  const handleDistrictChange = (nextDistrict: string | null) => {
    if (!nextDistrict) return;
    setDistrict(nextDistrict);
    setUpazila(getUpazilasByDistrict(nextDistrict)[0] ?? "");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    const nextErrors: FieldErrors = {
      name: trimmedName.length < 2 ? "Enter your full name." : undefined,
      bloodGroup: !bloodGroup ? "Select your blood group." : undefined,
      email: validateEmail(trimmedEmail),
      phone: !trimmedPhone
        ? "Phone number is required."
        : !/^[0-9+\-\s()]{10,18}$/.test(trimmedPhone)
          ? "Enter a valid phone number."
          : undefined,
      password: validateStrongPassword(password),
      confirmPassword:
        !confirmPassword
          ? "Please confirm your password."
          : confirmPassword !== password
            ? "Passwords do not match."
            : undefined,
    };

    const firstError = Object.values(nextErrors).find(Boolean);
    if (firstError) {
      triggerShake(nextErrors);
      notify.warning(firstError);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const { error } = await signUp.email({
        name: trimmedName,
        email: trimmedEmail,
        password,
        image: avatarUrl || undefined,
        phone: trimmedPhone,
        bloodGroup,
        district,
        upazila,
      });

      if (error) {
        const message = error.message ?? "Could not create your account.";
        triggerShake({ email: message });
        notify.error(message);
        return;
      }

      notify.success("Donor account created. Welcome to RedThread!");
      window.location.assign(callbackUrl);
    } catch {
      notify.error("Registration failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold tracking-[-0.02em] text-ink">
          Create your account
        </h2>
        <p className="text-sm text-ink-muted">
          Register to request blood or pledge donations in your area.
        </p>
      </div>

      <GoogleAuthButton label="Sign up with Google" callbackURL={callbackUrl} />

      <div className="flex items-center gap-3 text-[11px] font-medium tracking-wider text-ink-muted uppercase">
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
        or
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
      </div>

      <div className="flex flex-col gap-3.5">
        <AvatarUpload value={avatarUrl} onChange={setAvatarUrl} />

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="reg-name" className="text-xs font-medium text-ink">
              Full Name
            </label>
            <motion.div
              key={`name-${shakeCount.name}`}
              animate={
                shakeCount.name > 0 ? { x: [0, -6, 6, -4, 4, 0] } : undefined
              }
              transition={shakeTransition}
            >
              <input
                id="reg-name"
                type="text"
                autoComplete="name"
                placeholder="Farhana Rahman"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  clearError("name");
                }}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "reg-name-error" : undefined}
                required
                className={errors.name ? errorFieldClass : validFieldClass}
              />
            </motion.div>
            <FieldError id="reg-name-error" message={errors.name} />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="reg-blood" className="text-xs font-medium text-ink">
              Blood Group
            </label>
            <motion.div
              key={`blood-${shakeCount.bloodGroup}`}
              animate={
                shakeCount.bloodGroup > 0
                  ? { x: [0, -6, 6, -4, 4, 0] }
                  : undefined
              }
              transition={shakeTransition}
            >
              <Select
                value={bloodGroup}
                onValueChange={(val) => {
                  setBloodGroup(val ?? "");
                  clearError("bloodGroup");
                }}
              >
                <SelectTrigger
                  id="reg-blood"
                  aria-invalid={Boolean(errors.bloodGroup)}
                  className={
                    errors.bloodGroup
                      ? "border-thread focus:border-thread focus:ring-thread/15"
                      : undefined
                  }
                >
                  <SelectValue placeholder="Select group" />
                </SelectTrigger>
                <SelectContent>
                  {bloodGroups.map((group) => (
                    <SelectItem key={group} value={group}>
                      {group}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </motion.div>
            <FieldError id="reg-blood-error" message={errors.bloodGroup} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="reg-email" className="text-xs font-medium text-ink">
              Email Address
            </label>
            <motion.div
              key={`email-${shakeCount.email}`}
              animate={
                shakeCount.email > 0 ? { x: [0, -6, 6, -4, 4, 0] } : undefined
              }
              transition={shakeTransition}
            >
              <input
                id="reg-email"
                type="email"
                autoComplete="email"
                placeholder="farhana@redthread.org"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearError("email");
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "reg-email-error" : undefined}
                required
                className={errors.email ? errorFieldClass : validFieldClass}
              />
            </motion.div>
            <FieldError id="reg-email-error" message={errors.email} />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="reg-phone" className="text-xs font-medium text-ink">
              Phone Number
            </label>
            <motion.div
              key={`phone-${shakeCount.phone}`}
              animate={
                shakeCount.phone > 0 ? { x: [0, -6, 6, -4, 4, 0] } : undefined
              }
              transition={shakeTransition}
            >
              <input
                id="reg-phone"
                type="tel"
                autoComplete="tel"
                placeholder="+880 1711-000000"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  clearError("phone");
                }}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? "reg-phone-error" : undefined}
                required
                className={errors.phone ? errorFieldClass : validFieldClass}
              />
            </motion.div>
            <FieldError id="reg-phone-error" message={errors.phone} />
          </div>
        </div>

        {/* District & Upazila */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="reg-district"
              className="text-xs font-medium text-ink"
            >
              District
            </label>
            <Select value={district} onValueChange={handleDistrictChange}>
              <SelectTrigger id="reg-district">
                <SelectValue placeholder="Select district" />
              </SelectTrigger>
              <SelectContent>
                {districts.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="reg-upazila"
              className="text-xs font-medium text-ink"
            >
              Upazila
            </label>
            <Select
              value={upazila}
              onValueChange={(val) => val && setUpazila(val)}
            >
              <SelectTrigger id="reg-upazila">
                <SelectValue placeholder="Select upazila" />
              </SelectTrigger>
              <SelectContent>
                {upazilas.map((item) => (
                  <SelectItem key={item} value={item}>
                    {item}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Password & Confirm */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="reg-password"
              className="text-xs font-medium text-ink"
            >
              Password
            </label>
            <motion.div
              key={`password-${shakeCount.password}`}
              animate={
                shakeCount.password > 0
                  ? { x: [0, -6, 6, -4, 4, 0] }
                  : undefined
              }
              transition={shakeTransition}
              className="relative"
            >
              <input
                id="reg-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Min. 8 chars"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  clearError("password");
                }}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? "reg-password-error" : undefined
                }
                required
                className={`${
                  errors.password ? errorFieldClass : validFieldClass
                } pr-9`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex w-9 items-center justify-center text-ink-muted hover:text-ink"
              >
                {showPassword ? (
                  <EyeOff className="size-4" aria-hidden="true" />
                ) : (
                  <Eye className="size-4" aria-hidden="true" />
                )}
              </button>
            </motion.div>
            <FieldError id="reg-password-error" message={errors.password} />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="reg-confirm"
              className="text-xs font-medium text-ink"
            >
              Confirm Password
            </label>
            <motion.div
              key={`confirm-${shakeCount.confirmPassword}`}
              animate={
                shakeCount.confirmPassword > 0
                  ? { x: [0, -6, 6, -4, 4, 0] }
                  : undefined
              }
              transition={shakeTransition}
              className="relative"
            >
              <input
                id="reg-confirm"
                type={showConfirm ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Repeat password"
                value={confirmPassword}
                onChange={(e) => {
                  setConfirmPassword(e.target.value);
                  clearError("confirmPassword");
                }}
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={
                  errors.confirmPassword ? "reg-confirm-error" : undefined
                }
                required
                className={`${
                  errors.confirmPassword ? errorFieldClass : validFieldClass
                } pr-9`}
              />
              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
                aria-label={
                  showConfirm ? "Hide confirm password" : "Show confirm password"
                }
                className="absolute inset-y-0 right-0 flex w-9 items-center justify-center text-ink-muted hover:text-ink"
              >
                {showConfirm ? (
                  <EyeOff className="size-4" aria-hidden="true" />
                ) : (
                  <Eye className="size-4" aria-hidden="true" />
                )}
              </button>
            </motion.div>
            <FieldError
              id="reg-confirm-error"
              message={errors.confirmPassword}
            />
          </div>
        </div>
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
            Creating Account...
          </>
        ) : (
          <>
            Create Account
            <ArrowRight className="size-4" aria-hidden="true" />
          </>
        )}
      </motion.button>

      <p className="text-center text-xs text-ink-muted">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-medium text-ink underline underline-offset-4 hover:text-thread"
        >
          Sign in
        </Link>
      </p>
    </form>
  );
}
