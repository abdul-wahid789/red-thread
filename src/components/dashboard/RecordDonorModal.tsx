"use client";

import { useState, type FormEvent } from "react";
import { Check, Loader2, UserCheck, X } from "lucide-react";
import type { StaffDonorInfoInput } from "@/lib/api/dashboard";

interface RecordDonorModalProps {
  open: boolean;
  recipientName: string;
  bloodGroup: string;
  busy?: boolean;
  onClose: () => void;
  onConfirm: (donorInfo: StaffDonorInfoInput) => Promise<void> | void;
}

export function RecordDonorModal({
  open,
  recipientName,
  bloodGroup,
  busy = false,
  onClose,
  onConfirm,
}: RecordDonorModalProps) {
  const [donorName, setDonorName] = useState("");
  const [donorPhone, setDonorPhone] = useState("");
  const [donorEmail, setDonorEmail] = useState("");
  const [error, setError] = useState("");

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanName = donorName.trim();
    if (cleanName.length < 2) {
      setError("Please enter the donor's name to track this donation.");
      return;
    }
    setError("");
    await onConfirm({
      donorName: cleanName,
      ...(donorPhone.trim() ? { donorPhone: donorPhone.trim() } : {}),
      ...(donorEmail.trim() ? { donorEmail: donorEmail.trim() } : {}),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="flex w-full max-w-md flex-col gap-4 rounded-xl border border-line bg-paper p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
              <UserCheck className="size-4" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-base font-semibold text-ink">
                Record Donor &amp; Mark Done
              </h2>
              <p className="mt-0.5 text-xs text-ink-muted">
                Enter basic donor details for{" "}
                <strong className="text-ink">{recipientName}</strong> (
                {bloodGroup}) so this completed donation is tracked.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex size-7 items-center justify-center rounded-md text-ink-muted hover:bg-surface hover:text-ink"
          >
            <X className="size-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="record-donor-name"
              className="text-xs font-medium text-ink"
            >
              Donor Name *
            </label>
            <input
              id="record-donor-name"
              type="text"
              placeholder="e.g. Tariq Mahmud"
              value={donorName}
              onChange={(e) => {
                setDonorName(e.target.value);
                if (error) setError("");
              }}
              className="h-10 rounded-md border border-line bg-surface px-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-paper focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="record-donor-phone"
              className="text-xs font-medium text-ink"
            >
              Donor Phone (Recommended)
            </label>
            <input
              id="record-donor-phone"
              type="tel"
              placeholder="e.g. +880 1711-000000"
              value={donorPhone}
              onChange={(e) => setDonorPhone(e.target.value)}
              className="h-10 rounded-md border border-line bg-surface px-3 font-mono text-sm text-ink placeholder:font-sans placeholder:text-ink-muted/60 focus:border-ink focus:bg-paper focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="record-donor-email"
              className="text-xs font-medium text-ink"
            >
              Donor Email (Optional)
            </label>
            <input
              id="record-donor-email"
              type="email"
              placeholder="e.g. donor@example.com"
              value={donorEmail}
              onChange={(e) => setDonorEmail(e.target.value)}
              className="h-10 rounded-md border border-line bg-surface px-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-paper focus:outline-none"
            />
          </div>

          {error && <p className="text-xs font-medium text-thread">{error}</p>}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-9 rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-paper"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={busy}
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-emerald-600 px-4 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <Check className="size-3.5" />
              )}
              Save &amp; Mark Done
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
