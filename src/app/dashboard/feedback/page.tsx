"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Loader2, MessageSquare, Send, Star, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { normalizeDashboardRole } from "@/components/dashboard/DashboardShell";
import { notify } from "@/components/toast";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import type { DonationRequestItem } from "@/lib/api/dashboard";
import {
  getAllDonationRequests,
  getMyDonationRequests,
} from "@/lib/api/donation-requests";
import {
  createFeedback,
  deleteFeedback,
  getAllFeedback,
  getMyFeedback,
  type FeedbackItem,
} from "@/lib/api/feedback";
import { useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const RATINGS = [
  { value: 1, label: "1 · Poor" },
  { value: 2, label: "2 · Fair" },
  { value: 3, label: "3 · Good" },
  { value: 4, label: "4 · Great" },
  { value: 5, label: "5 · Excellent" },
] as const;

function formatFeedbackDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function formatRequestOptionLabel(req: DonationRequestItem): string {
  return `${req.recipientName} (${req.bloodGroup})`;
}

export default function DashboardFeedbackPage() {
  const { data: session } = useSession();
  const role = normalizeDashboardRole(
    (session?.user as { role?: string } | undefined)?.role
  );
  const isAdmin = role === "admin";
  const isVolunteer = role === "volunteer";

  const [rating, setRating] = useState<number>(5);
  const [relatedRequestId, setRelatedRequestId] = useState<string>("general");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [requests, setRequests] = useState<DonationRequestItem[]>([]);
  const [items, setItems] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (!session?.user) return;
    let active = true;

    const feedbackPromise = isAdmin ? getAllFeedback() : getMyFeedback();
    const requestsPromise = isAdmin
      ? Promise.resolve([])
      : (isVolunteer
          ? getAllDonationRequests({ limit: 50 })
          : getMyDonationRequests({ limit: 50 })
        )
          .then((res) =>
            res.items.filter(
              (r) => r.status === "done" || r.status === "canceled"
            )
          )
          .catch(() => []);

    Promise.all([feedbackPromise, requestsPromise])
      .then(([feedbackData, requestList]) => {
        if (!active) return;
        setItems(feedbackData);
        setRequests(requestList);
      })
      .catch((err) => {
        if (active) {
          notify.error(
            err instanceof Error ? err.message : "Failed to load feedback."
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [session?.user, isAdmin, isVolunteer]);

  const selectedRequest = requests.find((r) => r._id === relatedRequestId);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isAdmin) return;

    const trimmedTitle = title.trim();
    const trimmedMessage = message.trim();

    if (trimmedTitle.length < 3) {
      notify.warning("Please enter a summary title (at least 3 characters).");
      return;
    }
    if (trimmedMessage.length < 5) {
      notify.warning("Please enter detailed feedback (at least 5 characters).");
      return;
    }

    setSubmitting(true);
    try {
      const created = await createFeedback({
        rating,
        relatedRequestId:
          relatedRequestId !== "general" ? relatedRequestId : undefined,
        title: trimmedTitle,
        message: trimmedMessage,
      });
      setItems((prev) => [created, ...prev]);
      setTitle("");
      setMessage("");
      setRating(5);
      setRelatedRequestId("general");
      notify.success(
        "Feedback submitted!",
        "Thank you for helping improve RedThread."
      );
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Failed to submit feedback."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteFeedback(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
      setConfirmDeleteId(null);
      notify.success("Feedback removed.");
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : "Failed to remove feedback."
      );
    } finally {
      setDeletingId(null);
    }
  };

  if (isAdmin) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-[-0.025em] text-ink">
              Community Feedback Moderation
            </h1>
            <p className="mt-1 text-sm text-ink-muted">
              Review feedback submitted by donors and volunteers. Admins can
              remove inappropriate entries.
            </p>
          </div>
          <Badge variant="secondary" className="font-mono text-xs">
            {items.length} Total Entries
          </Badge>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[0, 1, 2, 3].map((n) => (
              <div
                key={n}
                className="flex flex-col gap-3 rounded-xl border border-line bg-paper p-5"
              >
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-4 w-56" />
                <Skeleton className="h-14 w-full" />
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-xl border border-line bg-paper p-10 text-center">
            <MessageSquare className="size-6 text-ink-muted" />
            <p className="text-sm font-medium text-ink">
              No community feedback submitted yet
            </p>
            <p className="text-xs text-ink-muted">
              Feedback submitted by donors and volunteers will appear here and
              on the public home page.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {items.map((item) => (
              <motion.article
                key={item._id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col justify-between gap-4 rounded-xl border border-line bg-paper p-5"
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-md border border-thread/30 bg-thread-soft px-2 py-0.5 font-mono text-xs font-semibold text-thread-ink">
                        <Star className="size-3 fill-current" />
                        {item.rating}/5 · {item.relatedRequestLabel || "General"}
                      </span>
                      <span className="inline-flex rounded-full border border-line bg-surface px-2 py-0.5 text-[11px] font-medium text-ink-muted capitalize">
                        {item.userRole}
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={deletingId === item._id}
                      onClick={() => setConfirmDeleteId(item._id)}
                      className="inline-flex h-7 items-center gap-1 rounded-md border border-thread/30 bg-thread-soft px-2.5 text-xs font-medium text-thread-ink transition-colors hover:bg-thread hover:text-white disabled:opacity-50"
                    >
                      <Trash2 className="size-3.5" aria-hidden="true" />
                      Remove
                    </button>
                  </div>

                  <h2 className="text-sm font-semibold text-ink">
                    {item.title}
                  </h2>
                  <p className="text-xs leading-relaxed text-ink-muted">
                    {item.message}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-xs text-ink-muted">
                  <span className="font-medium text-ink">
                    {item.userName}
                    {item.userEmail ? ` (${item.userEmail})` : ""}
                  </span>
                  <span className="font-mono">
                    {formatFeedbackDate(item.createdAt)}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {confirmDeleteId && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-xs"
            onClick={() => setConfirmDeleteId(null)}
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
                    Remove this feedback?
                  </h2>
                  <p className="mt-1 text-sm text-ink-muted">
                    It will be permanently deleted from the database and the
                    home page.
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setConfirmDeleteId(null)}
                  className="h-9 rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink hover:bg-paper"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={deletingId === confirmDeleteId}
                  onClick={() => handleDelete(confirmDeleteId)}
                  className="h-9 rounded-md bg-thread px-4 text-sm font-medium text-on-thread hover:bg-thread-deep disabled:opacity-50"
                >
                  {deletingId === confirmDeleteId ? "Removing..." : "Remove"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-[-0.025em] text-ink">
            Share Feedback
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Help us improve donor matching, volunteer dispatch speed, and
            hospital coordination.
          </p>
        </div>
        <span className="rounded-md border border-line bg-paper px-3 py-1 font-mono text-xs text-ink-muted">
          Avg. Response · 24h
        </span>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left: Feedback Submission Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-5 rounded-xl border border-line bg-paper p-5 sm:p-6 lg:col-span-7"
        >
          <div className="flex flex-col gap-2">
            <label className="text-xs font-medium text-ink">
              Overall Experience Rating
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {RATINGS.map((item) => {
                const selected = rating === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setRating(item.value)}
                    className={cn(
                      "h-9 rounded-md border px-2 font-mono text-xs font-medium transition-colors",
                      selected
                        ? "border-thread bg-thread-soft text-thread-ink"
                        : "border-line bg-surface text-ink-muted hover:border-ink hover:text-ink"
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-ink">
              Related Request
            </label>
            <Select
              value={relatedRequestId}
              onValueChange={(val) => {
                if (val) setRelatedRequestId(val);
              }}
            >
              <SelectTrigger className="h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink">
                <SelectValue>
                  {selectedRequest ? (
                    <span className="flex items-center gap-2 truncate font-mono text-xs sm:text-sm">
                      <span>{formatRequestOptionLabel(selectedRequest)}</span>
                    </span>
                  ) : (
                    <span className="text-sm text-ink-muted">
                      General / Platform Experience
                    </span>
                  )}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="general">
                  <span className="text-sm">General / Platform Experience</span>
                </SelectItem>
                {requests.map((req) => (
                  <SelectItem key={req._id} value={req._id}>
                    <div className="flex items-center justify-between gap-3">
                      <span className="truncate text-sm font-medium text-ink">
                        {req.recipientName}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1.5">
                        <span className="rounded border border-thread/30 bg-thread-soft px-1.5 py-0.5 font-mono text-[11px] font-semibold text-thread-ink">
                          {req.bloodGroup}
                        </span>
                        <span className="text-[11px] font-medium text-ink-muted capitalize">
                          {req.status}
                        </span>
                      </span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="feedback-title"
              className="text-xs font-medium text-ink"
            >
              Summary Title
            </label>
            <input
              id="feedback-title"
              type="text"
              placeholder="e.g. Fast volunteer confirmation at Square Hospital"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="h-10 w-full rounded-md border border-line bg-surface px-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-paper focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="feedback-message"
              className="text-xs font-medium text-ink"
            >
              Detailed Feedback
            </label>
            <textarea
              id="feedback-message"
              rows={4}
              placeholder="Share what worked well or what we can improve..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-md border border-line bg-surface p-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-ink focus:bg-paper focus:outline-none"
            />
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-thread px-5 text-sm font-medium text-on-thread transition-colors hover:bg-thread-deep disabled:opacity-50"
            >
              {submitting ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="size-4" aria-hidden="true" />
              )}
              {submitting ? "Submitting..." : "Submit Feedback"}
            </button>
          </div>
        </motion.form>

        {/* Right: User's Submitted Feedback */}
        <div className="flex flex-col gap-4 rounded-xl border border-line bg-paper p-5 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-ink">
                Your Submitted Feedback
              </h2>
              <p className="text-xs text-ink-muted">
                Recent notes shared with RedThread
              </p>
            </div>
            <Badge variant="secondary" className="font-mono text-xs">
              {items.length}
            </Badge>
          </div>

          {loading ? (
            <div className="flex flex-col gap-3">
              <Skeleton className="h-20 w-full rounded-lg" />
              <Skeleton className="h-20 w-full rounded-lg" />
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-lg border border-dashed border-line bg-surface p-6 text-center text-xs text-ink-muted">
              You have not submitted any feedback yet.
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {items.map((item) => (
                <div
                  key={item._id}
                  className="flex flex-col gap-2 rounded-lg border border-line bg-surface p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded border border-thread/30 bg-thread-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-thread-ink">
                      {item.rating}/5 · {item.relatedRequestLabel || "General"}
                    </span>
                    <button
                      type="button"
                      disabled={deletingId === item._id}
                      onClick={() => handleDelete(item._id)}
                      title="Delete feedback"
                      aria-label="Delete feedback"
                      className="inline-flex size-6 items-center justify-center rounded text-ink-muted transition-colors hover:bg-paper hover:text-thread disabled:opacity-50"
                    >
                      <Trash2 className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="text-xs font-semibold text-ink">{item.title}</p>
                  <p className="text-xs leading-relaxed text-ink-muted">
                    {item.message}
                  </p>
                  <p className="font-mono text-[11px] text-ink-muted">
                    {formatFeedbackDate(item.createdAt)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
