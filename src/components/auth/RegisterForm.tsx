"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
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

const fieldClass =
  "h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:border-ink focus:bg-paper focus:outline-none focus:ring-2 focus:ring-ink/10";

export function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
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

  const upazilas = getUpazilasByDistrict(district);

  const handleDistrictChange = (nextDistrict: string | null) => {
    if (!nextDistrict) return;
    setDistrict(nextDistrict);
    setUpazila(getUpazilasByDistrict(nextDistrict)[0] ?? "");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail || !bloodGroup || !district || !upazila) {
      notify.warning("Please complete all required donor profile fields.");
      return;
    }

    if (password.length < 8) {
      notify.warning("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      notify.error("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      const { error } = await signUp.email({
        name: trimmedName,
        email: trimmedEmail,
        password,
        image: avatarUrl || undefined,
        bloodGroup,
        district,
        upazila,
      });

      if (error) {
        notify.error(error.message ?? "Could not create your account.");
        return;
      }

      notify.success("Donor account created. Welcome to RedThread!");
      router.push("/dashboard");
      router.refresh();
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
          Create your donor account
        </h2>
        <p className="text-sm text-ink-muted">
          Register to request blood or pledge donations in your area.
        </p>
      </div>

      <GoogleAuthButton label="Sign up with Google" />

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
            <input
              id="reg-name"
              type="text"
              autoComplete="name"
              placeholder="Farhana Rahman"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className={fieldClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="reg-blood" className="text-xs font-medium text-ink">
              Blood Group
            </label>
            <Select
              value={bloodGroup}
              onValueChange={(val) => setBloodGroup(val ?? "")}
            >
              <SelectTrigger id="reg-blood">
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
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="reg-email" className="text-xs font-medium text-ink">
            Email Address
          </label>
          <input
            id="reg-email"
            type="email"
            autoComplete="email"
            placeholder="farhana@redthread.org"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={fieldClass}
          />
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
            <div className="relative">
              <input
                id="reg-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Min. 8 chars"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className={`${fieldClass} pr-9`}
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
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="reg-confirm"
              className="text-xs font-medium text-ink"
            >
              Confirm Password
            </label>
            <div className="relative">
              <input
                id="reg-confirm"
                type={showConfirm ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Repeat password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className={`${fieldClass} pr-9`}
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
            </div>
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-thread px-5 text-sm font-medium text-on-thread transition-colors hover:bg-thread-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-thread focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Creating Account...
          </>
        ) : (
          <>
            Create Donor Account
            <ArrowRight className="size-4" aria-hidden="true" />
          </>
        )}
      </button>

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
