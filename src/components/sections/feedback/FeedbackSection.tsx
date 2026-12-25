"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MessageSquare, Star } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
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
    getPublicFeedback(6)
      .then((data) => {
        if (active) setLiveFeedback(data);
      })
      .catch(() => {
        if (active) setLiveFeedback([]);
      });
    return () => {
      active = false;
    };
  }, []);

  const isLoading = liveFeedback === null;
  const items = liveFeedback ?? [];

  return (
    <section className="border-b border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-2xl leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
            Trusted by donors, families, and dispatchers.
          </h2>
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
                className="h-full justify-between gap-5 rounded-md border-line border-t-2 border-t-thread bg-paper p-6"
              >
                <div className="flex flex-col gap-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <Skeleton className="size-9 rounded-full" />
                  <div className="flex flex-col gap-1.5">
                    <Skeleton className="h-3.5 w-28" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : items.length === 0 ? (
          <Card className="flex flex-col items-center gap-3 rounded-md border-dashed border-line bg-surface p-10 text-center">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-thread-soft text-thread">
              <MessageSquare className="size-5" aria-hidden="true" />
            </span>
            <div className="max-w-md space-y-1">
              <p className="text-sm font-semibold text-ink">
                No community feedback yet
              </p>
              <p className="text-xs leading-relaxed text-ink-muted">
                Verified donors and volunteers can share feedback from their
                dashboard, and it will appear live here.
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
                <Card className="uiverse-card h-full justify-between gap-5 rounded-md border-line border-t-2 border-t-thread bg-paper p-6">
                  <div className="flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1 rounded border border-thread/30 bg-thread-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-thread-ink">
                        <Star className="size-3 fill-current" />
                        {item.rating}/5
                      </span>
                      {item.relatedRequestLabel && (
                        <span className="font-mono text-[11px] font-medium text-ink-muted">
                          {item.relatedRequestLabel}
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-ink">
                      {item.title}
                    </p>
                    <p className="text-sm leading-[1.6] text-pretty text-ink-muted">
                      {item.message}
                    </p>
                  </div>
                  <div className="flex flex-col gap-3">
                    <Separator />
                    <div className="flex items-center gap-3">
                      <span
                        className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-thread-soft font-mono text-xs leading-[1.4] font-medium text-thread-ink"
                        aria-hidden="true"
                      >
                        {getInitials(item.userName)}
                      </span>
                      <div>
                        <p className="text-sm leading-[1.4] font-medium tracking-[-0.005em] text-ink">
                          {item.userName}
                        </p>
                        <p className="text-xs leading-[1.4] font-medium text-ink-muted">
                          {item.userRole === "volunteer"
                            ? "Verified Volunteer"
                            : "Verified Donor"}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
