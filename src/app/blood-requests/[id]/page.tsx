"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Droplet,
  Hospital,
  Loader2,
  MapPin,
  Pencil,
  Phone,
  Trash2,
  User as UserIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { AppBreadcrumb } from "@/components/dashboard/DashboardBreadcrumb";
import { RequestDetailSkeleton } from "@/components/dashboard/RequestDetailSkeleton";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/navbar";
import { notify } from "@/components/toast";
import { Badge } from "@/components/ui/badge";
import {
  deleteDonationRequest,
  updateDonationRequestStatus,
  type DonationRequestItem,
} from "@/lib/api/dashboard";
import {
  donateToRequest,
  getDonationRequestById,
} from "@/lib/api/donation-requests";
import { getMyProfile } from "@/lib/api/users";
import { useSession } from "@/lib/auth-client";

const statusBadgeClass: Record<string, string> = {
  pending:
    "border-on-warning-container/20 bg-warning-container text-on-warning-container",
  inprogress: "border-ink/20 bg-surface text-ink",
  done: "border-success/30 bg-success/10 text-success",
  canceled: "border-thread/30 bg-thread-soft text-thread-ink",
};

function BloodRequestDetailsContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const requestId = params.id;
  const user = session?.user;

  const [item, setItem] = useState<DonationRequestItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [donateModalOpen, setDonateModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [defaultPhone, setDefaultPhone] = useState("");
  const [useAlternativePhone, setUseAlternativePhone] = useState(false);
  const [alternativePhone, setAlternativePhone] = useState("");
  const [phoneError, setPhoneError] = useState("");

  useEffect(() => {
    if (!isPending && !user) {
      router.replace("/login");
    }
  }, [isPending, user, router]);

  useEffect(() => {
    if (!user || !requestId) return;
    let cancelled = false;

    getDonationRequestById(requestId)
      .then((data) => {
        if (!cancelled) setItem(data);
      })
      .catch((err) => {
        if (!cancelled) {
          const msg =
            err instanceof Error ? err.message : "Failed to load request.";
          setErrorMsg(msg);
          notify.error(msg);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user, requestId]);

  const handleOpenDonateModal = () => {
    const sessionPhone =
      (user as { phone?: string } | undefined)?.phone?.trim() ?? "";
    setDefaultPhone(sessionPhone);
    setUseAlternativePhone(!sessionPhone);
    setAlternativePhone("");
    setPhoneError("");
    setDonateModalOpen(true);

    if (!sessionPhone && user) {
      getMyProfile()
        .then((profile) => {
          const profilePhone = profile.phone?.trim() ?? "";
          if (profilePhone) {
            setDefaultPhone(profilePhone);
            setUseAlternativePhone(false);
          }
        })
        .catch(() => {
          // Keep alternative input open if profile fetch fails.
        });
    }
  };

  const handleConfirmDonate = async () => {
    if (!item) return;

    const chosenPhone = useAlternativePhone
      ? alternativePhone.trim()
      : defaultPhone.trim();

    if (!chosenPhone || !/^[+\d\s()-]{7,20}$/.test(chosenPhone)) {
      setPhoneError(
        "Please enter a valid phone number for this donation request."
      );
      return;
    }

    setPhoneError("");
    setBusy(true);
    try {
      const updated = await donateToRequest(item._id, {
        donorPhone: chosenPhone,
      });
      setItem(updated);
      setDonateModalOpen(false);
      notify.success(
        "Donation pledge confirmed!",
        "Your contact number for this request has been shared."
      );
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Could not confirm donation."
      );
    } finally {
      setBusy(false);
    }
  };

  const handleStatusUpdate = async (status: "done" | "canceled") => {
    if (!item) return;
    setBusy(true);
    try {
      const updated = await updateDonationRequestStatus(item._id, status);
      setItem(updated);
      notify.success(`Request marked as ${status}.`);
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Failed to update status."
      );
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!item) return;
    setBusy(true);
    try {
      await deleteDonationRequest(item._id);
      notify.success("Donation request deleted.");
      router.push("/dashboard/my-donation-requests");
      router.refresh();
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Failed to delete request."
      );
      setBusy(false);
    }
  };

  const isCreator = Boolean(user?.id && item?.requesterId === user.id);
  const targetUnits = item?.unitsNeeded ?? 1;
  const confirmedUnits = item?.confirmedUnits ?? (item?.donorName ? 1 : 0);
  const alreadyConfirmed = Boolean(
    user?.id &&
      (item?.confirmedDonors ?? []).some((entry) => entry.donorId === user.id)
  );
  const canDonate =
    !isCreator &&
    !alreadyConfirmed &&
    item?.status !== "done" &&
    item?.status !== "canceled" &&
    confirmedUnits < targetUnits;

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        <AppBreadcrumb />
        {isPending || !user || loading ? (
          <RequestDetailSkeleton />
        ) : errorMsg || !item ? (
          <div className="flex flex-col items-start gap-4 rounded-lg border border-line bg-paper p-6">
            <p className="text-sm font-medium text-thread">
              {errorMsg || "Donation request not found."}
            </p>
            <Link
              href="/dashboard/my-donation-requests"
              className="inline-flex h-9 items-center gap-2 rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-paper"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to Requests
            </Link>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-6"
          >
            {/* Header & Creator Actions */}
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <Link
                  href="/dashboard/my-donation-requests"
                  className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink"
                >
                  <ArrowLeft className="size-3.5" aria-hidden="true" />
                  Back to Requests
                </Link>
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="text-2xl font-semibold tracking-[-0.025em] text-ink">
                    Blood Request for {item.recipientName}
                  </h1>
                  <Badge className="font-mono">{item.bloodGroup}</Badge>
                  <span
                    className={`inline-flex rounded-[4px] border px-2.5 py-0.5 text-xs font-medium ${
                      statusBadgeClass[item.status] ?? statusBadgeClass.pending
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>

              {isCreator && (
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/dashboard/edit-donation-request/${item._id}`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-line bg-paper px-3.5 text-xs font-medium text-ink hover:border-ink"
                  >
                    <Pencil className="size-3.5" aria-hidden="true" />
                    Edit
                  </Link>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => setDeleteModalOpen(true)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-thread/30 bg-thread-soft px-3.5 text-xs font-medium text-thread-ink hover:bg-thread hover:text-white"
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                    Delete
                  </button>
                </div>
              )}
            </div>

            {/* Details Card */}
            <div className="flex flex-col gap-6 rounded-xl border border-line bg-paper p-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Hospital
                    className="mt-0.5 size-4 shrink-0 text-thread"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-ink-muted">
                      Hospital
                    </p>
                    <p className="text-sm font-medium text-ink">
                      {item.hospitalName}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 size-4 shrink-0 text-thread"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-ink-muted">
                      Location &amp; Address
                    </p>
                    <p className="text-sm font-medium text-ink">
                      {item.recipientDistrict}, {item.recipientUpazila}
                    </p>
                    <p className="text-xs text-ink-muted">{item.fullAddress}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar
                    className="mt-0.5 size-4 shrink-0 text-thread"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-ink-muted">
                      Donation Schedule
                    </p>
                    <p className="font-mono text-sm font-medium text-ink tabular-nums">
                      {item.donationDate} · {item.donationTime}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <UserIcon
                    className="mt-0.5 size-4 shrink-0 text-thread"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-medium text-ink-muted">
                      Requested By
                    </p>
                    <p className="text-sm font-medium text-ink">
                      {item.requesterName}
                    </p>
                    <p className="font-mono text-xs text-ink-muted">
                      {item.requesterEmail}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-line bg-surface p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium tracking-wider text-ink-muted uppercase">
                    Units Progress
                  </p>
                  <span className="font-mono text-xs font-semibold text-ink tabular-nums">
                    {confirmedUnits} / {targetUnits}{" "}
                    {targetUnits === 1 ? "unit" : "units"} confirmed
                  </span>
                </div>
                <p className="mt-3 text-xs font-medium tracking-wider text-ink-muted uppercase">
                  Request Message
                </p>
                <p className="mt-1.5 text-sm leading-[1.6] text-ink">
                  {item.requestMessage}
                </p>
              </div>

              {(item.confirmedDonors?.length || item.donorName) && (
                <div className="rounded-lg border border-success/30 bg-success/10 p-4">
                  <p className="text-xs font-medium tracking-wider text-success uppercase">
                    Confirmed Donors ({confirmedUnits}/{targetUnits})
                  </p>
                  {item.confirmedDonors && item.confirmedDonors.length > 0 ? (
                    <div className="mt-2 flex flex-col gap-1.5">
                      {item.confirmedDonors.map((d) => (
                        <div
                          key={d.donorId}
                          className="flex flex-wrap items-center justify-between gap-2 text-xs"
                        >
                          <span className="font-semibold text-ink">
                            {d.donorName}
                          </span>
                          <div className="flex flex-wrap items-center gap-3 font-mono text-ink-muted">
                            {d.donorPhone && (
                              <span className="inline-flex items-center gap-1 text-ink">
                                <Phone className="size-3 text-success" aria-hidden="true" />
                                {d.donorPhone}
                              </span>
                            )}
                            <span>{d.donorEmail}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <>
                      <p className="mt-1 text-sm font-semibold text-ink">
                        {item.donorName}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted">
                        {item.donorPhone && (
                          <span className="inline-flex items-center gap-1 text-ink">
                            <Phone className="size-3 text-success" aria-hidden="true" />
                            {item.donorPhone}
                          </span>
                        )}
                        <span>{item.donorEmail}</span>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Bottom Action Bar */}
              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-line pt-4">
                {isCreator && item.status === "inprogress" && (
                  <>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handleStatusUpdate("done")}
                      className="inline-flex h-10 items-center rounded-md bg-success px-5 text-sm font-medium text-white hover:opacity-90 disabled:opacity-50"
                    >
                      Mark Done
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handleStatusUpdate("canceled")}
                      className="inline-flex h-10 items-center rounded-md border border-thread/30 bg-thread-soft px-5 text-sm font-medium text-thread-ink hover:bg-thread hover:text-white disabled:opacity-50"
                    >
                      Cancel Match
                    </button>
                  </>
                )}

                {canDonate && (
                  <button
                    type="button"
                    onClick={handleOpenDonateModal}
                    className="inline-flex h-11 items-center gap-2 rounded-md bg-thread px-6 text-sm font-medium text-on-thread transition-colors hover:bg-thread-deep"
                  >
                    <Droplet className="size-4" aria-hidden="true" />
                    Donate Blood
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </main>

      <Footer />

      {/* Donate Confirmation Modal */}
      {donateModalOpen && item && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-xs"
          onClick={() => setDonateModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="flex w-full max-w-md flex-col gap-4 rounded-xl border border-line bg-paper p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h2 className="text-lg font-semibold text-ink">
                Confirm Blood Donation
              </h2>
              <p className="mt-1 text-sm text-ink-muted">
                Confirming will assign you as the donor and change this request
                status from <strong className="text-ink">pending</strong> to{" "}
                <strong className="text-ink">inprogress</strong>.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-ink">
                  Donor Name (Read Only)
                </label>
                <input
                  type="text"
                  value={user?.name ?? ""}
                  readOnly
                  className="h-10 rounded-md border border-line bg-surface/60 px-3 text-sm text-ink-muted"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-medium text-ink">
                  Donor Email (Read Only)
                </label>
                <input
                  type="email"
                  value={user?.email ?? ""}
                  readOnly
                  className="h-10 rounded-md border border-line bg-surface/60 px-3 text-sm text-ink-muted"
                />
              </div>

              <div className="flex flex-col gap-2 rounded-lg border border-line bg-surface p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-ink">
                    Your Contact Phone Number
                  </span>
                  <span className="font-mono text-xs font-semibold text-ink tabular-nums">
                    {defaultPhone || "Not set on profile"}
                  </span>
                </div>

                {defaultPhone && (
                  <>
                    <p className="text-xs text-ink-muted">
                      Is this phone number correct for this blood donation
                      request?
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setUseAlternativePhone(false);
                          setPhoneError("");
                        }}
                        className={`h-8 rounded-md border px-2.5 text-xs font-medium transition-colors ${
                          !useAlternativePhone
                            ? "border-thread bg-thread-soft text-thread-ink"
                            : "border-line bg-paper text-ink-muted hover:text-ink"
                        }`}
                      >
                        Yes, use this
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setUseAlternativePhone(true);
                          setPhoneError("");
                        }}
                        className={`h-8 rounded-md border px-2.5 text-xs font-medium transition-colors ${
                          useAlternativePhone
                            ? "border-thread bg-thread-soft text-thread-ink"
                            : "border-line bg-paper text-ink-muted hover:text-ink"
                        }`}
                      >
                        No, add alternative
                      </button>
                    </div>
                  </>
                )}

                {useAlternativePhone && (
                  <div className="mt-1 flex flex-col gap-1.5">
                    <label
                      htmlFor="alt-donor-phone"
                      className="text-xs font-medium text-ink"
                    >
                      Alternative Phone Number (This Request Only)
                    </label>
                    <input
                      id="alt-donor-phone"
                      type="tel"
                      placeholder="e.g. +880 1711-000000"
                      value={alternativePhone}
                      onChange={(e) => {
                        setAlternativePhone(e.target.value);
                        if (phoneError) setPhoneError("");
                      }}
                      className="h-10 rounded-md border border-line bg-paper px-3 font-mono text-sm text-ink placeholder:font-sans placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
                    />
                    <p className="text-[11px] leading-relaxed text-ink-muted">
                      Only used for this blood request. Your default profile
                      phone number will not be changed.
                    </p>
                  </div>
                )}

                {phoneError && (
                  <p className="text-xs font-medium text-thread">
                    {phoneError}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDonateModalOpen(false)}
                className="h-9 rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-paper"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={handleConfirmDonate}
                className="inline-flex h-9 items-center gap-2 rounded-md bg-thread px-4 text-sm font-medium text-on-thread hover:bg-thread-deep disabled:opacity-50"
              >
                {busy && (
                  <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                )}
                Confirm Donation
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-xs"
          onClick={() => setDeleteModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="flex w-full max-w-md flex-col gap-4 rounded-xl border border-line bg-paper p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-thread-soft text-thread">
                <Trash2 className="size-4" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-base font-semibold text-ink">
                  Delete donation request?
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  This will permanently delete your blood donation request.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteModalOpen(false)}
                className="h-9 rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-paper"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={handleDelete}
                className="h-9 rounded-md bg-thread px-4 text-sm font-medium text-on-thread hover:bg-thread-deep disabled:opacity-50"
              >
                {busy ? "Deleting..." : "Delete Request"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function BloodRequestDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-surface">
          <Navbar />
          <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
            <RequestDetailSkeleton />
          </main>
          <Footer />
        </div>
      }
    >
      <BloodRequestDetailsContent />
    </Suspense>
  );
}
