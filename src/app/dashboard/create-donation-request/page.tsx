"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Loader2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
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
import { createDonationRequest } from "@/lib/api/donation-requests";
import { useSession } from "@/lib/auth-client";
import { districts, getUpazilasByDistrict } from "@/lib/geo/bangladesh";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

type FieldName =
  | "recipientName"
  | "hospitalName"
  | "fullAddress"
  | "bloodGroup"
  | "donationDate"
  | "donationTime"
  | "requestMessage";

type FieldErrors = Partial<Record<FieldName, string>>;
type ShakeCounts = Record<FieldName, number>;

const initialShakes: ShakeCounts = {
  recipientName: 0,
  hospitalName: 0,
  fullAddress: 0,
  bloodGroup: 0,
  donationDate: 0,
  donationTime: 0,
  requestMessage: 0,
};

const baseInputClass =
  "h-10 w-full rounded-md border bg-surface px-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:bg-paper focus:outline-none focus:ring-2";
const validInputClass = `${baseInputClass} border-line focus:border-ink focus:ring-ink/10`;
const errorInputClass = `${baseInputClass} border-thread focus:border-thread focus:ring-thread/15`;

const shakeTransition = { duration: 0.35, ease: "easeInOut" as const };

function FieldError({ message }: { message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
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

export default function CreateDonationRequestPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const user = session?.user;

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
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [shakeCount, setShakeCount] = useState<ShakeCounts>(initialShakes);

  const upazilas = getUpazilasByDistrict(recipientDistrict);

  const clearError = (field: FieldName) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleDistrictChange = (nextDistrict: string | null) => {
    if (!nextDistrict) return;
    setRecipientDistrict(nextDistrict);
    setRecipientUpazila(getUpazilasByDistrict(nextDistrict)[0] ?? "");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nextErrors: FieldErrors = {
      recipientName: !recipientName.trim()
        ? "Recipient name is required."
        : undefined,
      hospitalName: !hospitalName.trim()
        ? "Hospital name is required."
        : undefined,
      fullAddress: !fullAddress.trim()
        ? "Full address line is required."
        : undefined,
      bloodGroup: !bloodGroup ? "Select a blood group." : undefined,
      donationDate: !donationDate ? "Donation date is required." : undefined,
      donationTime: !donationTime ? "Donation time is required." : undefined,
      requestMessage: !requestMessage.trim()
        ? "Please explain why blood is needed."
        : undefined,
    };

    const firstError = Object.values(nextErrors).find(Boolean);
    if (firstError) {
      setErrors(nextErrors);
      setShakeCount((prev) => ({
        recipientName: nextErrors.recipientName
          ? prev.recipientName + 1
          : prev.recipientName,
        hospitalName: nextErrors.hospitalName
          ? prev.hospitalName + 1
          : prev.hospitalName,
        fullAddress: nextErrors.fullAddress
          ? prev.fullAddress + 1
          : prev.fullAddress,
        bloodGroup: nextErrors.bloodGroup
          ? prev.bloodGroup + 1
          : prev.bloodGroup,
        donationDate: nextErrors.donationDate
          ? prev.donationDate + 1
          : prev.donationDate,
        donationTime: nextErrors.donationTime
          ? prev.donationTime + 1
          : prev.donationTime,
        requestMessage: nextErrors.requestMessage
          ? prev.requestMessage + 1
          : prev.requestMessage,
      }));
      notify.warning(firstError);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      await createDonationRequest({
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

      notify.success(
        "Donation request created.",
        "Your request is now listed as pending."
      );
      router.push("/dashboard/my-donation-requests");
      router.refresh();
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Failed to create request."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="flex max-w-3xl flex-col gap-6"
    >
      <div>
        <h1 className="text-2xl font-semibold tracking-[-0.025em] text-ink">
          Create Donation Request
        </h1>
        <p className="mt-1 text-sm text-ink-muted">
          Submit a verified hospital request. All new requests start with status{" "}
          <strong className="font-medium text-ink">pending</strong>.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5 rounded-lg border border-line bg-paper p-6"
        noValidate
      >
        {/* Read-only requester info */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="req-requester-name"
              className="text-xs font-medium text-ink"
            >
              Requester Name (Read Only)
            </label>
            <input
              id="req-requester-name"
              type="text"
              value={user?.name ?? ""}
              readOnly
              className="h-10 w-full cursor-not-allowed rounded-md border border-line bg-surface/60 px-3 text-sm text-ink-muted"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="req-requester-email"
              className="text-xs font-medium text-ink"
            >
              Requester Email (Read Only)
            </label>
            <input
              id="req-requester-email"
              type="email"
              value={user?.email ?? ""}
              readOnly
              className="h-10 w-full cursor-not-allowed rounded-md border border-line bg-surface/60 px-3 text-sm text-ink-muted"
            />
          </div>
        </div>

        {/* Recipient Name, District & Upazila */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="req-recipient-name"
              className="text-xs font-medium text-ink"
            >
              Recipient Name
            </label>
            <motion.div
              key={`recipientName-${shakeCount.recipientName}`}
              animate={
                shakeCount.recipientName > 0
                  ? { x: [0, -6, 6, -4, 4, 0] }
                  : undefined
              }
              transition={shakeTransition}
            >
              <input
                id="req-recipient-name"
                type="text"
                placeholder="Nadia Rahman"
                value={recipientName}
                onChange={(e) => {
                  setRecipientName(e.target.value);
                  clearError("recipientName");
                }}
                aria-invalid={Boolean(errors.recipientName)}
                className={
                  errors.recipientName ? errorInputClass : validInputClass
                }
              />
            </motion.div>
            <FieldError message={errors.recipientName} />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="req-district"
              className="text-xs font-medium text-ink"
            >
              Recipient District
            </label>
            <Select
              value={recipientDistrict}
              onValueChange={handleDistrictChange}
            >
              <SelectTrigger id="req-district">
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
              htmlFor="req-upazila"
              className="text-xs font-medium text-ink"
            >
              Recipient Upazila
            </label>
            <Select
              value={recipientUpazila}
              onValueChange={(val) => val && setRecipientUpazila(val)}
            >
              <SelectTrigger id="req-upazila">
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

        {/* Hospital Name & Full Address */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="req-hospital"
              className="text-xs font-medium text-ink"
            >
              Hospital Name
            </label>
            <motion.div
              key={`hospitalName-${shakeCount.hospitalName}`}
              animate={
                shakeCount.hospitalName > 0
                  ? { x: [0, -6, 6, -4, 4, 0] }
                  : undefined
              }
              transition={shakeTransition}
            >
              <input
                id="req-hospital"
                type="text"
                placeholder="Dhaka Medical College Hospital"
                value={hospitalName}
                onChange={(e) => {
                  setHospitalName(e.target.value);
                  clearError("hospitalName");
                }}
                aria-invalid={Boolean(errors.hospitalName)}
                className={
                  errors.hospitalName ? errorInputClass : validInputClass
                }
              />
            </motion.div>
            <FieldError message={errors.hospitalName} />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="req-address"
              className="text-xs font-medium text-ink"
            >
              Full Address Line
            </label>
            <motion.div
              key={`fullAddress-${shakeCount.fullAddress}`}
              animate={
                shakeCount.fullAddress > 0
                  ? { x: [0, -6, 6, -4, 4, 0] }
                  : undefined
              }
              transition={shakeTransition}
            >
              <input
                id="req-address"
                type="text"
                placeholder="Zahir Raihan Rd, Dhaka"
                value={fullAddress}
                onChange={(e) => {
                  setFullAddress(e.target.value);
                  clearError("fullAddress");
                }}
                aria-invalid={Boolean(errors.fullAddress)}
                className={
                  errors.fullAddress ? errorInputClass : validInputClass
                }
              />
            </motion.div>
            <FieldError message={errors.fullAddress} />
          </div>
        </div>

        {/* Blood Group, Units Needed, Date & Time */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="req-blood" className="text-xs font-medium text-ink">
              Blood Group
            </label>
            <motion.div
              key={`bloodGroup-${shakeCount.bloodGroup}`}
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
                  id="req-blood"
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
            <FieldError message={errors.bloodGroup} />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="req-units" className="text-xs font-medium text-ink">
              Units Needed
            </label>
            <input
              id="req-units"
              type="number"
              min={1}
              max={10}
              value={unitsNeeded}
              onChange={(e) => setUnitsNeeded(e.target.value)}
              required
              className={validInputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="req-date" className="text-xs font-medium text-ink">
              Donation Date
            </label>
            <motion.div
              key={`donationDate-${shakeCount.donationDate}`}
              animate={
                shakeCount.donationDate > 0
                  ? { x: [0, -6, 6, -4, 4, 0] }
                  : undefined
              }
              transition={shakeTransition}
            >
              <DatePicker
                id="req-date"
                value={donationDate}
                hasError={Boolean(errors.donationDate)}
                onChange={(val) => {
                  setDonationDate(val);
                  clearError("donationDate");
                }}
              />
            </motion.div>
            <FieldError message={errors.donationDate} />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="req-time" className="text-xs font-medium text-ink">
              Donation Time
            </label>
            <motion.div
              key={`donationTime-${shakeCount.donationTime}`}
              animate={
                shakeCount.donationTime > 0
                  ? { x: [0, -6, 6, -4, 4, 0] }
                  : undefined
              }
              transition={shakeTransition}
            >
              <TimePicker
                id="req-time"
                value={donationTime}
                hasError={Boolean(errors.donationTime)}
                onChange={(val) => {
                  setDonationTime(val);
                  clearError("donationTime");
                }}
              />
            </motion.div>
            <FieldError message={errors.donationTime} />
          </div>
        </div>

        {/* Request Message */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="req-message" className="text-xs font-medium text-ink">
            Request Message
          </label>
          <motion.div
            key={`requestMessage-${shakeCount.requestMessage}`}
            animate={
              shakeCount.requestMessage > 0
                ? { x: [0, -6, 6, -4, 4, 0] }
                : undefined
            }
            transition={shakeTransition}
          >
            <textarea
              id="req-message"
              rows={4}
              placeholder="Explain why blood is needed, ward/bed details, and urgency..."
              value={requestMessage}
              onChange={(e) => {
                setRequestMessage(e.target.value);
                clearError("requestMessage");
              }}
              aria-invalid={Boolean(errors.requestMessage)}
              className={`w-full rounded-md border bg-surface p-3 text-sm text-ink placeholder:text-ink-muted/60 transition-colors focus:bg-paper focus:outline-none focus:ring-2 ${
                errors.requestMessage
                  ? "border-thread focus:border-thread focus:ring-thread/15"
                  : "border-line focus:border-ink focus:ring-ink/10"
              }`}
            />
          </motion.div>
          <FieldError message={errors.requestMessage} />
        </div>

        <div className="flex justify-end border-t border-line pt-4">
          <motion.button
            type="submit"
            disabled={submitting}
            whileTap={{ scale: 0.99 }}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-thread px-6 text-sm font-medium text-on-thread transition-colors hover:bg-thread-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-thread focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Submitting...
              </>
            ) : (
              <>
                Request Blood
                <ArrowRight className="size-4" aria-hidden="true" />
              </>
            )}
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
}
