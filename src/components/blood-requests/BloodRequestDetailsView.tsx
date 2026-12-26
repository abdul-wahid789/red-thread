"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Droplet,
  Hospital,
  Loader2,
  Mail,
  MapPin,
  MessageSquareQuote,
  Pencil,
  Phone,
  ShieldCheck,
  Trash2,
  User as UserIcon,
} from "lucide-react";
import { motion } from "motion/react";
import { AppBreadcrumb } from "@/components/dashboard/DashboardBreadcrumb";
import { RequestDetailSkeleton } from "@/components/dashboard/RequestDetailSkeleton";
import { notify } from "@/components/toast";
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

interface BloodRequestDetailsViewProps {
  inDashboard?: boolean;
}

export function BloodRequestDetailsView({
  inDashboard = false,
}: BloodRequestDetailsViewProps) {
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
      const target = requestId ? `/blood-requests/${requestId}` : "/blood-requests";
      router.replace(`/login?callbackUrl=${encodeURIComponent(target)}`);
    }
  }, [isPending, user, router, requestId]);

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
        updated.status === "inprogress"
          ? "This request is now in progress. Your contact number has been shared."
          : "Your contact number has been shared. Waiting for remaining units."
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
      router.push(
        inDashboard ? "/dashboard/my-donation-requests" : "/blood-requests"
      );
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Failed to delete request."
      );
      setBusy(false);
    }
  };

  const userRole = (user as { role?: string } | undefined)?.role ?? "donor";
  const isAdmin = userRole === "admin";
  const isVolunteer = userRole === "volunteer";
  const isCreator = Boolean(user?.id && item?.requesterId === user.id);
  const canEdit = isCreator || isAdmin;
  const canManageStatus = isCreator || isAdmin || isVolunteer;
  const targetUnits = item?.unitsNeeded ?? 1;
  const confirmedUnits = item?.confirmedUnits ?? (item?.donorName ? 1 : 0);
  const progressPercent = Math.min(
    100,
    Math.round((confirmedUnits / Math.max(1, targetUnits)) * 100)
  );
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

  const backHref = inDashboard
    ? "/dashboard/my-donation-requests"
    : "/blood-requests";

  return (
    <>
      {isPending || !user || loading ? (
        <>
          {!inDashboard && <AppBreadcrumb />}
          <RequestDetailSkeleton />
        </>
      ) : errorMsg || !item ? (
        <>
          {!inDashboard && <AppBreadcrumb />}
          <div className="flex flex-col items-start gap-4 rounded-lg border border-line bg-paper p-6">
            <p className="text-sm font-medium text-thread">
              {errorMsg || "Donation request not found."}
            </p>
            <Link
              href={backHref}
              className="inline-flex h-9 items-center gap-2 rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-paper"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to Requests
            </Link>
          </div>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-5"
        >
          {/* Top Bar: Breadcrumb (outside dashboard) + Creator/Admin Actions */}
          {(!inDashboard || canEdit) && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              {!inDashboard ? (
                <div className="[&_nav]:mb-0">
                  <AppBreadcrumb />
                </div>
              ) : (
                <div />
              )}

              {canEdit && (
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    href={`/dashboard/edit-donation-request/${item._id}`}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-line bg-paper px-3 text-xs font-medium text-ink transition-colors hover:border-ink"
                  >
                    <Pencil className="size-3.5" aria-hidden="true" />
                    Edit Request
                  </Link>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => setDeleteModalOpen(true)}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-thread/30 bg-thread-soft px-3 text-xs font-medium text-thread-ink transition-colors hover:bg-thread hover:text-white disabled:opacity-50"
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" />
                    Delete
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Case Header Banner */}
          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0B1120] p-6 text-slate-50 shadow-sm sm:p-7">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_90%_at_90%_10%,rgba(185,28,28,0.45),transparent_70%)]"
              aria-hidden="true"
            />
            <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div className="flex flex-col gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-wider text-slate-200 uppercase">
                    REQ-{item._id.slice(-6).toUpperCase()}
                  </span>
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase ${
                      statusBadgeClass[item.status] ?? statusBadgeClass.pending
                    }`}
                  >
                    {item.status === "inprogress" ? "In Progress" : item.status}
                  </span>
                </div>

                <h1 className="text-2xl leading-tight font-semibold tracking-[-0.025em] text-white sm:text-3xl">
                  Blood Request for {item.recipientName}
                </h1>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Hospital
                      className="size-3.5 text-red-400"
                      aria-hidden="true"
                    />
                    {item.hospitalName}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin
                      className="size-3.5 text-red-400"
                      aria-hidden="true"
                    />
                    {item.recipientDistrict}, {item.recipientUpazila}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                    <Clock
                      className="size-3.5 text-red-400"
                      aria-hidden="true"
                    />
                    {item.donationDate} · {item.donationTime}
                  </span>
                </div>
              </div>

              {/* Highlighted Blood Group Tile */}
              <div className="flex shrink-0 items-center gap-4 rounded-xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-xs sm:flex-col sm:gap-1 sm:text-center">
                <span className="text-[11px] font-medium tracking-wider text-slate-300 uppercase">
                  Blood Group
                </span>
                <span className="font-mono text-3xl leading-none font-bold text-white sm:text-4xl">
                  {item.bloodGroup}
                </span>
                <span className="text-xs font-medium text-red-200">
                  {targetUnits} {targetUnits === 1 ? "Unit" : "Units"} Needed
                </span>
              </div>
            </div>
          </div>

          {/* 2-Column Body */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Column: Clinical & Location Info */}
            <div className="flex flex-col gap-5 lg:col-span-8">
              {/* Hospital & Schedule Details */}
              <section className="rounded-xl border border-line bg-paper p-5 sm:p-6">
                <h2 className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                  Clinical &amp; Dispatch Details
                </h2>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="flex items-start gap-3 rounded-lg border border-line bg-surface p-3.5">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-thread-soft text-thread">
                      <Hospital className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-ink-muted">
                        Hospital
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-ink">
                        {item.hospitalName}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-lg border border-line bg-surface p-3.5">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-thread-soft text-thread">
                      <Calendar className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-ink-muted">
                        Donation Schedule
                      </p>
                      <p className="mt-0.5 font-mono text-sm font-semibold text-ink tabular-nums">
                        {item.donationDate} · {item.donationTime}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-lg border border-line bg-surface p-3.5 sm:col-span-2">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-thread-soft text-thread">
                      <MapPin className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-ink-muted">
                        Location &amp; Full Street Address
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-ink">
                        {item.recipientDistrict}, {item.recipientUpazila}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                        {item.fullAddress}
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Request Message */}
              <section className="rounded-xl border border-line bg-paper p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <MessageSquareQuote
                    className="size-4 text-thread"
                    aria-hidden="true"
                  />
                  <h2 className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                    Request Message &amp; Patient Notes
                  </h2>
                </div>
                <div className="mt-3 rounded-lg border-l-2 border-thread bg-surface px-4 py-3.5">
                  <p className="text-sm leading-[1.7] text-ink">
                    {item.requestMessage}
                  </p>
                </div>
              </section>

              {/* Confirmed Donors */}
              {(item.confirmedDonors?.length || item.donorName) && (
                <section className="rounded-xl border border-success/30 bg-success/5 p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-success uppercase">
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                      Confirmed Donors ({confirmedUnits}/{targetUnits})
                    </h2>
                  </div>

                  {item.confirmedDonors && item.confirmedDonors.length > 0 ? (
                    <div className="mt-3 flex flex-col gap-2.5">
                      {item.confirmedDonors.map((d) => (
                        <div
                          key={d.donorId}
                          className="flex flex-col justify-between gap-2 rounded-lg border border-success/20 bg-paper p-3.5 sm:flex-row sm:items-center"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-success/15 text-xs font-semibold text-success">
                              {d.donorName.slice(0, 2).toUpperCase()}
                            </span>
                            <span className="text-sm font-semibold text-ink">
                              {d.donorName}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted">
                            {d.donorPhone && (
                              <a
                                href={`tel:${d.donorPhone}`}
                                className="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-2 py-1 font-medium text-ink transition-colors hover:border-success"
                              >
                                <Phone
                                  className="size-3 text-success"
                                  aria-hidden="true"
                                />
                                {d.donorPhone}
                              </a>
                            )}
                            <a
                              href={`mailto:${d.donorEmail}`}
                              className="inline-flex items-center gap-1 hover:text-ink"
                            >
                              <Mail className="size-3" aria-hidden="true" />
                              {d.donorEmail}
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-3 flex flex-col justify-between gap-2 rounded-lg border border-success/20 bg-paper p-3.5 sm:flex-row sm:items-center">
                      <span className="text-sm font-semibold text-ink">
                        {item.donorName}
                      </span>
                      <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted">
                        {item.donorPhone && (
                          <a
                            href={`tel:${item.donorPhone}`}
                            className="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-2 py-1 font-medium text-ink"
                          >
                            <Phone
                              className="size-3 text-success"
                              aria-hidden="true"
                            />
                            {item.donorPhone}
                          </a>
                        )}
                        <span>{item.donorEmail}</span>
                      </div>
                    </div>
                  )}
                </section>
              )}
            </div>

            {/* Right Column: Fulfillment, Action & Requester */}
            <div className="flex flex-col gap-5 lg:col-span-4">
              {/* Units Progress & Action Card */}
              <section className="flex flex-col gap-4 rounded-xl border border-line bg-paper p-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                    Units Fulfillment
                  </h2>
                  <span className="font-mono text-xs font-semibold text-ink tabular-nums">
                    {confirmedUnits} / {targetUnits}{" "}
                    {targetUnits === 1 ? "unit" : "units"}
                  </span>
                </div>

                <div className="h-2 w-full overflow-hidden rounded-full bg-surface">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full rounded-full ${
                      confirmedUnits >= targetUnits ? "bg-success" : "bg-thread"
                    }`}
                  />
                </div>

                <p className="text-xs text-ink-muted">
                  {confirmedUnits >= targetUnits
                    ? "All requested blood units have been pledged."
                    : `${targetUnits - confirmedUnits} more ${
                        targetUnits - confirmedUnits === 1 ? "unit" : "units"
                      } needed for this request.`}
                </p>

                {canDonate && (
                  <div className="flex flex-col gap-2.5 border-t border-line pt-4">
                    <button
                      type="button"
                      onClick={handleOpenDonateModal}
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-thread px-5 text-sm font-semibold text-on-thread shadow-xs transition-colors hover:bg-thread-deep"
                    >
                      <Droplet className="size-4" aria-hidden="true" />
                      Donate Blood
                    </button>
                    <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-ink-muted">
                      <ShieldCheck
                        className="mt-0.5 size-3.5 shrink-0 text-thread"
                        aria-hidden="true"
                      />
                      Confirming shares your contact number for this request and
                      moves it to In Progress.
                    </p>
                  </div>
                )}

                {alreadyConfirmed && (
                  <div className="flex items-center gap-2 rounded-lg border border-success/30 bg-success/10 px-3 py-2.5 text-xs font-medium text-success">
                    <CheckCircle2
                      className="size-4 shrink-0"
                      aria-hidden="true"
                    />
                    You have pledged to donate for this request.
                  </div>
                )}

                {canManageStatus && item.status === "inprogress" && (
                  <div className="flex flex-col gap-2 border-t border-line pt-4">
                    <p className="text-[11px] font-medium tracking-wider text-ink-muted uppercase">
                      Update Match Status
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleStatusUpdate("done")}
                        className="inline-flex h-9 items-center justify-center rounded-md bg-success px-3 text-xs font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                      >
                        Mark Done
                      </button>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => handleStatusUpdate("canceled")}
                        className="inline-flex h-9 items-center justify-center rounded-md border border-thread/30 bg-thread-soft px-3 text-xs font-semibold text-thread-ink transition-colors hover:bg-thread hover:text-white disabled:opacity-50"
                      >
                        Cancel Match
                      </button>
                    </div>
                  </div>
                )}
              </section>

              {/* Requester Card */}
              <section className="flex flex-col gap-3 rounded-xl border border-line bg-paper p-5">
                <h2 className="text-xs font-semibold tracking-wider text-ink-muted uppercase">
                  Requested By
                </h2>
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-thread-soft text-xs font-semibold text-thread-ink">
                    <UserIcon className="size-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">
                      {item.requesterName}
                    </p>
                    <a
                      href={`mailto:${item.requesterEmail}`}
                      className="mt-0.5 block truncate font-mono text-xs text-ink-muted transition-colors hover:text-thread"
                    >
                      {item.requesterEmail}
                    </a>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </motion.div>
      )}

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
    </>
  );
}
