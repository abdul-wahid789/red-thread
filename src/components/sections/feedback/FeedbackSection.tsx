/*
 * From Uiverse.io by gharsh11032000 - https://uiverse.io/gharsh11032000/tidy-termite-70
 * MIT License, Copyright (c) gharsh11032000 (Harsh Gupta)
 */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MessageSquare, Star } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getPublicFeedback, type FeedbackItem } from "@/lib/api/feedback";
import { cn } from "@/lib/utils";

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function FeedbackSection() {
  const [liveFeedback, setLiveFeedback] = useState<FeedbackItem[] | null>(null);

  useEffect(() => {
    let active = true;
    getPublicFeedback(3)
      .then((data) => {
        if (active) setLiveFeedback(data.slice(0, 3));
      })
      .catch(() => {
        if (active) setLiveFeedback([]);
      });
    return () => {
      active = false;
    };
  }, []);

  const isLoading = liveFeedback === null;
  const items = (liveFeedback ?? []).slice(0, 3);

  return (
    <section className="border-b border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-2xl leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
              Trusted by donors, families, and dispatchers.
            </h2>
            <p className="text-sm text-ink-muted">
              Latest 3 verified feedback entries from our donors and volunteers.
            </p>
          </div>
          <Link
            href="/dashboard/feedback"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "shrink-0"
            )}
          >
            Share Your Feedback
          </Link>
        </Reveal>

        {isLoading ? (
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {[0, 1, 2].map((idx) => (
              <Card
                key={idx}
                className="h-full min-h-[280px] justify-between gap-5 rounded-[24px] border-line bg-paper p-7"
              >
                <div className="flex items-center gap-3">
                  <Skeleton className="size-10 rounded-full" />
                  <div className="flex flex-col gap-1.5">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <Skeleton className="size-9 rounded" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                </div>
              </Card>
            ))}
          </div>
        ) : items.length === 0 ? (
          <Card className="flex flex-col items-center gap-3 rounded-[24px] border-dashed border-line bg-surface p-10 text-center">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-thread-soft text-thread">
              <MessageSquare className="size-5" aria-hidden="true" />
            </span>
            <div className="max-w-md space-y-1">
              <p className="text-sm font-semibold text-ink">
                No community feedback yet
              </p>
              <p className="text-xs leading-relaxed text-ink-muted">
                Verified donors and volunteers can share feedback from their
                dashboard, and the latest 3 will appear live here.
              </p>
            </div>
            <Link
              href="/dashboard/feedback"
              className={cn(buttonVariants({ size: "sm" }), "mt-1")}
            >
              Be the first to share feedback
            </Link>
          </Card>
        ) : (
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {items.map((item, index) => (
              <Reveal key={item._id} delay={index * 0.06} className="h-full">
                <div className="uiverse-tidy-card flex h-full min-h-[290px] flex-col justify-between gap-4 border border-line bg-paper p-7">
                  {/* Header: User Info + Rating */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-thread-soft font-mono text-xs font-semibold text-thread-ink"
                        aria-hidden="true"
                      >
                        {getInitials(item.userName)}
                      </span>
                      <div>
                        <strong className="block text-sm font-semibold text-ink">
                          {item.userName}
                        </strong>
                        <p className="text-xs font-medium text-ink-muted">
                          {item.userRole === "volunteer"
                            ? "Verified Volunteer"
                            : "Verified Donor"}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-thread/30 bg-thread-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-thread-ink">
                      <Star className="size-3 fill-current" />
                      {item.rating}/5
                    </span>
                  </div>

                  {/* Footer: Quote Icon + Feedback Content (no View More button) */}
                  <div className="flex flex-col items-start gap-3">
                    <svg
                      viewBox="0 0 24 24"
                      className="size-9 text-thread/80"
                      aria-hidden="true"
                    >
                      <path
                        fill="currentColor"
                        d="M4.58341 17.3211C3.55316 16.2274 3 15 3 13.0103C3 9.51086 5.45651 6.37366 9.03059 4.82318L9.92328 6.20079C6.58804 8.00539 5.93618 10.346 5.67564 11.822C6.21263 11.5443 6.91558 11.4466 7.60471 11.5105C9.40908 11.6778 10.8312 13.159 10.8312 15C10.8312 16.933 9.26416 18.5 7.33116 18.5C6.2581 18.5 5.23196 18.0095 4.58341 17.3211ZM14.5834 17.3211C13.5532 16.2274 13 15 13 13.0103C13 9.51086 15.4565 6.37366 19.0306 4.82318L19.9233 6.20079C16.588 8.00539 15.9362 10.346 15.6756 11.822C16.2126 11.5443 16.9156 11.4466 17.6047 11.5105C19.4091 11.6778 20.8312 13.159 20.8312 15C20.8312 16.933 19.2642 18.5 17.3312 18.5C16.2581 18.5 15.232 18.0095 14.5834 17.3211Z"
                      />
                    </svg>
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-ink">
                        {item.title}
                      </p>
                      <p className="text-sm leading-relaxed text-ink-muted">
                        {item.message}
                      </p>
                    </div>
                    {item.relatedRequestLabel && (
                      <span className="font-mono text-[11px] font-medium text-ink-muted">
                        {item.relatedRequestLabel}
                      </span>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
