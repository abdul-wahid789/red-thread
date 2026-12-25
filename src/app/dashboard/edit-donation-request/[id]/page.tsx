"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Save, ShieldAlert, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { RequestDetailSkeleton } from "@/components/dashboard/RequestDetailSkeleton";
import { notify } from "@/components/toast";
import { DatePicker } from "@/components/ui/date-picker";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TimePicker } from "@/components/ui/time-picker";
import {
  deleteDonationRequest,
  type DonationRequestItem,
} from "@/lib/api/dashboard";
import {
  getDonationRequestById,
  updateDonationRequest,
} from "@/lib/api/donation-requests";
import { useSession } from "@/lib/auth-client";
import { districts, getUpazilasByDistrict } from "@/lib/geo/bangladesh";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

const baseInputClass =
  "h-10 w-full rounded-md border bg-surface px-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:bg-paper focus:outline-none focus:ring-2";
const validInputClass = `${baseInputClass} border-line focus:border-ink focus:ring-ink/10`;
const errorInputClass = `${baseInputClass} border-thread focus:border-thread focus:ring-thread/15`;

function EditDonationRequestContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { data: session } = useSession();
  const user = session?.user;

  const requestId = params.id;
  const [item, setItem] = useState<DonationRequestItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [recipientName, setRecipientName] = useState("");
  const [recipientDistrict, setRecipientDistrict] = useState(districts[0]);
  const [recipientUpazila, setRecipientUpazila] = useState(
    () => getUpazilasByDistrict(districts[0])[0] ?? ""
  );
  const [hospitalName, setHospitalName] = useState("");
  const [fullAddress, setFullAddress] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [unitsNeeded, setUnitsNeeded] = useState("1");
  const [donationDate, setDonationDate] = useState("");
  const [donationTime, setDonationTime] = useState("");
  const [requestMessage, setRequestMessage] = useState("");
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!requestId) return;
    let cancelled = false;

    getDonationRequestById(requestId)
      .then((data) => {
        if (cancelled) return;
        setItem(data);

        const resolvedDistrict = districts.includes(data.recipientDistrict)
          ? data.recipientDistrict
          : districts[0];
        const availableUpazilas = getUpazilasByDistrict(resolvedDistrict);
        const resolvedUpazila = availableUpazilas.includes(
          data.recipientUpazila
        )
          ? data.recipientUpazila
          : availableUpazilas[0] ?? "";

        setRecipientName(data.recipientName);
        setRecipientDistrict(resolvedDistrict);
        setRecipientUpazila(resolvedUpazila);
        setHospitalName(data.hospitalName);
        setFullAddress(data.fullAddress);
        setBloodGroup(data.bloodGroup);
        setUnitsNeeded(String(data.unitsNeeded ?? 1));
        setDonationDate(data.donationDate);
        setDonationTime(data.donationTime);
        setRequestMessage(data.requestMessage);
      })
      .catch((err) => {
        if (!cancelled) {
          const msg =
            err instanceof Error
              ? err.message
              : "Failed to load donation request.";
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
  }, [requestId]);

  if (loading) {
    return <RequestDetailSkeleton />;
  }

  if (errorMsg || !item) {
    return (
      <div className="flex max-w-xl flex-col items-start gap-4 rounded-lg border border-line bg-paper p-6">
        <p className="text-sm font-medium text-thread">
          {errorMsg || "Donation request not found."}
        </p>
        <Link
          href="/dashboard/my-donation-requests"
          className="inline-flex h-9 items-center gap-2 rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-paper"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to My Requests
        </Link>
      </div>
    );
  }

  const isCreator = Boolean(user?.id && item.requesterId === user.id);
  const isAdmin =
    (user as { role?: string } | undefined)?.role === "admin";

  if (!isCreator && !isAdmin) {
    return (
      <div className="flex max-w-xl flex-col items-start gap-4 rounded-lg border border-thread/30 bg-paper p-6">
        <span className="inline-flex size-10 items-center justify-center rounded-md bg-thread-soft text-thread">
          <ShieldAlert className="size-5" aria-hidden="true" />
        </span>
        <div>
          <h1 className="text-lg font-semibold text-ink">
            Edit Access Restricted
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Only the requester or an admin can edit this donation request.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href={`/dashboard/donation-requests/${item._id}`}
            className="inline-flex h-9 items-center rounded-md bg-ink px-4 text-sm font-medium text-paper hover:opacity-90"
          >
            View Request Details
          </Link>
          <Link
            href="/dashboard"
            className="inline-flex h-9 items-center rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-paper"
          >
            Back to Overview
          </Link>
        </div>
      </div>
    );
  }

  const upazilas = getUpazilasByDistrict(recipientDistrict);

  const handleDistrictChange = (nextDistrict: string | null) => {
    if (!nextDistrict) return;
    setRecipientDistrict(nextDistrict);
    setRecipientUpazila(getUpazilasByDistrict(nextDistrict)[0] ?? "");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: Record<string, string> = {};
    if (!recipientName.trim()) nextErrors.recipientName = "Recipient name is required.";
    if (!hospitalName.trim()) nextErrors.hospitalName = "Hospital name is required.";
    if (!fullAddress.trim()) nextErrors.fullAddress = "Full address is required.";
    if (!bloodGroup) nextErrors.bloodGroup = "Select a blood group.";
    if (!donationDate) nextErrors.donationDate = "Donation date is required.";
    if (!donationTime) nextErrors.donationTime = "Donation time is required.";
    if (!requestMessage.trim()) nextErrors.requestMessage = "Request message is required.";

    const firstError = Object.values(nextErrors)[0];
    if (firstError) {
      setFormErrors(nextErrors);
      notify.warning(firstError);
      return;
    }

    setFormErrors({});
    setSaving(true);
    try {
      await updateDonationRequest(item._id, {
        recipientName: recipientName.trim(),
        recipientDistrict,
        recipientUpazila,
        hospitalName: hospitalName.trim(),
        fullAddress: fullAddress.trim(),
        bloodGroup,
        unitsNeeded: Math.max(1, Math.min(10, Number(unitsNeeded) || 1)),
        donationDate,
        donationTime,
        requestMessage: requestMessage.trim(),
      });

      notify.success("Donation request updated.");
      router.push(`/dashboard/donation-requests/${item._id}`);
      router.refresh();
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Failed to update request."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteDonationRequest(item._id);
      notify.success("Donation request deleted.");
      router.push("/dashboard/my-donation-requests");
      router.refresh();
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Failed to delete request."
      );
      setDeleting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="flex max-w-3xl flex-col gap-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/dashboard/my-donation-requests"
            className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back to My Requests
          </Link>
          <h1 className="text-2xl font-semibold tracking-[-0.025em] text-ink">
            Edit Donation Request
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Update recipient, hospital, or schedule details for this request.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setConfirmDelete(true)}
          className="inline-flex h-9 items-center gap-1.5 rounded-md border border-thread/30 bg-thread-soft px-3.5 text-xs font-medium text-thread-ink hover:bg-thread hover:text-white"
        >
          <Trash2 className="size-3.5" aria-hidden="true" />
          Delete Request
        </button>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 rounded-lg border border-line bg-paper p-6"
        noValidate
      >
        {/* Read-only requester */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-ink">
              Requester Name (Read Only)
            </label>
            <input
              type="text"
              value={item.requesterName}
              readOnly
              className="h-10 w-full cursor-not-allowed rounded-md border border-line bg-surface/60 px-3 text-sm text-ink-muted"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-ink">
              Requester Email (Read Only)
            </label>
            <input
              type="email"
              value={item.requesterEmail}
              readOnly
              className="h-10 w-full cursor-not-allowed rounded-md border border-line bg-surface/60 px-3 text-sm text-ink-muted"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="edit-recipient"
              className="text-xs font-medium text-ink"
            >
              Recipient Name
            </label>
            <input
              id="edit-recipient"
              type="text"
              value={recipientName}
              onChange={(e) => {
                setRecipientName(e.target.value);
                setFormErrors((p) => ({ ...p, recipientName: "" }));
              }}
              className={
                formErrors.recipientName ? errorInputClass : validInputClass
              }
            />
            <AnimatePresence>
              {formErrors.recipientName && (
                <p className="text-xs font-medium text-thread">
                  {formErrors.recipientName}
                </p>
              )}
            </AnimatePresence>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="edit-district"
              className="text-xs font-medium text-ink"
            >
              District
            </label>
            <Select
              value={recipientDistrict}
              onValueChange={handleDistrictChange}
            >
              <SelectTrigger id="edit-district">
                <SelectValue placeholder="Select district" />
              </SelectTrigger>
              <SelectContent>
                {districts.map((d) => (
                  <SelectItem key={d} value={d}>
                    {d}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="edit-upazila"
              className="text-xs font-medium text-ink"
            >
              Upazila
            </label>
            <Select
              value={recipientUpazila}
              onValueChange={(val) => val && setRecipientUpazila(val)}
            >
              <SelectTrigger id="edit-upazila">
                <SelectValue placeholder="Select upazila" />
              </SelectTrigger>
              <SelectContent>
                {upazilas.map((u) => (
                  <SelectItem key={u} value={u}>
                    {u}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="edit-hospital"
              className="text-xs font-medium text-ink"
            >
              Hospital Name
            </label>
            <input
              id="edit-hospital"
              type="text"
              value={hospitalName}
              onChange={(e) => {
                setHospitalName(e.target.value);
                setFormErrors((p) => ({ ...p, hospitalName: "" }));
              }}
              className={
                formErrors.hospitalName ? errorInputClass : validInputClass
              }
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="edit-address"
              className="text-xs font-medium text-ink"
            >
              Full Address Line
            </label>
            <input
              id="edit-address"
              type="text"
              value={fullAddress}
              onChange={(e) => {
                setFullAddress(e.target.value);
                setFormErrors((p) => ({ ...p, fullAddress: "" }));
              }}
              className={
                formErrors.fullAddress ? errorInputClass : validInputClass
              }
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="edit-blood"
              className="text-xs font-medium text-ink"
            >
              Blood Group
            </label>
            <Select
              value={bloodGroup}
              onValueChange={(val) => setBloodGroup(val ?? "")}
            >
              <SelectTrigger id="edit-blood">
                <SelectValue placeholder="Select group" />
              </SelectTrigger>
              <SelectContent>
                {bloodGroups.map((g) => (
                  <SelectItem key={g} value={g}>
                    {g}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="edit-units"
              className="text-xs font-medium text-ink"
            >
              Units Needed
            </label>
            <input
              id="edit-units"
              type="number"
              min={1}
              max={10}
              value={unitsNeeded}
              onChange={(e) => setUnitsNeeded(e.target.value)}
              className={validInputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="edit-date" className="text-xs font-medium text-ink">
              Donation Date
            </label>
            <DatePicker
              id="edit-date"
              value={donationDate}
              onChange={setDonationDate}
              disablePast={false}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="edit-time" className="text-xs font-medium text-ink">
              Donation Time
            </label>
            <TimePicker
              id="edit-time"
              value={donationTime}
              onChange={setDonationTime}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="edit-message"
            className="text-xs font-medium text-ink"
          >
            Request Message
          </label>
          <textarea
            id="edit-message"
            rows={4}
            value={requestMessage}
            onChange={(e) => setRequestMessage(e.target.value)}
            className="w-full rounded-md border border-line bg-surface p-3 text-sm text-ink focus:border-ink focus:bg-paper focus:outline-none focus:ring-2 focus:ring-ink/10"
          />
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-line pt-4">
          <Link
            href={`/dashboard/donation-requests/${item._id}`}
            className="inline-flex h-10 items-center rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-paper"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex h-10 items-center gap-2 rounded-md bg-thread px-5 text-sm font-medium text-on-thread transition-colors hover:bg-thread-deep disabled:opacity-60"
          >
            {saving ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Updating...
              </>
            ) : (
              <>
                <Save className="size-4" aria-hidden="true" />
                Update Donation Request
              </>
            )}
          </button>
        </div>
      </form>

      {confirmDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-xs"
          onClick={() => setConfirmDelete(false)}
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
                  This action cannot be undone. The request will be permanently
                  removed.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="h-9 rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-paper"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={handleDelete}
                className="h-9 rounded-md bg-thread px-4 text-sm font-medium text-on-thread hover:bg-thread-deep disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Delete Request"}
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

export default function EditDonationRequestPage() {
  return (
    <Suspense fallback={<RequestDetailSkeleton />}>
      <EditDonationRequestContent />
    </Suspense>
  );
}
