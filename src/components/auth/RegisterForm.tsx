"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Upload } from "lucide-react";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

const districtUpazilas: Record<string, string[]> = {
  Dhaka: ["Dhanmondi", "Gulshan", "Mirpur", "Mohammadpur", "Uttara"],
  Chattogram: ["Agrabad", "Halishahar", "Mirsharai", "Panchlaish", "Sitakunda"],
  Sylhet: ["Beanibazar", "Bishwanath", "Golapganj", "Kotwali", "Zaintapur"],
  Rajshahi: ["Bagha", "Boalia", "Charghat", "Godagari", "Paba"],
  Khulna: ["Batiaghata", "Daulatpur", "Dumuria", "Khalishpur", "Sonadanga"],
};

const districts = Object.keys(districtUpazilas);

const fieldClass =
  "h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:border-ink focus:bg-paper focus:outline-none focus:ring-2 focus:ring-ink/10";

export function RegisterForm() {
  const [district, setDistrict] = useState(districts[0]);
  const [upazila, setUpazila] = useState(districtUpazilas[districts[0]][0]);
  const [avatarName, setAvatarName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const upazilas = districtUpazilas[district] ?? [];

  const handleDistrictChange = (nextDistrict: string) => {
    setDistrict(nextDistrict);
    setUpazila(districtUpazilas[nextDistrict]?.[0] ?? "");
  };

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex flex-col gap-5"
      noValidate
    >
      <div className="flex flex-col gap-1">
        <h2 className="text-xl font-semibold tracking-[-0.02em] text-ink">
          Create your donor account
        </h2>
        <p className="text-sm text-ink-muted">
          Register to request blood or pledge donations in your area.
        </p>
      </div>

      <div className="flex flex-col gap-3.5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="reg-name" className="text-xs font-medium text-ink">
            Full Name
          </label>
          <input
            id="reg-name"
            type="text"
            autoComplete="name"
            placeholder="Farhana Rahman"
            required
            className={fieldClass}
          />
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
            required
            className={fieldClass}
          />
        </div>

        {/* Avatar & Blood Group */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="reg-avatar" className="text-xs font-medium text-ink">
              Avatar Photo
            </label>
            <label
              htmlFor="reg-avatar"
              className="flex h-10 cursor-pointer items-center gap-2 rounded-md border border-dashed border-line bg-surface px-3 text-xs text-ink-muted transition-colors hover:border-ink hover:text-ink"
            >
              <Upload className="size-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {avatarName || "Choose image..."}
              </span>
              <input
                id="reg-avatar"
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) =>
                  setAvatarName(e.target.files?.[0]?.name ?? "")
                }
              />
            </label>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="reg-blood" className="text-xs font-medium text-ink">
              Blood Group
            </label>
            <select id="reg-blood" defaultValue="" required className={fieldClass}>
              <option value="" disabled>
                Select group
              </option>
              {bloodGroups.map((group) => (
                <option key={group} value={group}>
                  {group}
                </option>
              ))}
            </select>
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
            <select
              id="reg-district"
              value={district}
              onChange={(e) => handleDistrictChange(e.target.value)}
              className={fieldClass}
            >
              {districts.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="reg-upazila"
              className="text-xs font-medium text-ink"
            >
              Upazila
            </label>
            <select
              id="reg-upazila"
              value={upazila}
              onChange={(e) => setUpazila(e.target.value)}
              className={fieldClass}
            >
              {upazilas.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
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
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-thread px-5 text-sm font-medium text-on-thread transition-colors hover:bg-thread-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-thread focus-visible:ring-offset-2"
      >
        Create Donor Account
        <ArrowRight className="size-4" aria-hidden="true" />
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

