"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { getPublicFeedback, type FeedbackItem } from "@/lib/api/feedback";
import { cn } from "@/lib/utils";
import { testimonials } from "./feedback.data";

interface DisplayStory {
  id: string;
  quote: string;
  title?: string;
  rating?: number;
  relatedRequestLabel?: string;
  name: string;
  role: string;
  initials: string;
}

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

  const stories: DisplayStory[] =
    liveFeedback && liveFeedback.length > 0
      ? liveFeedback.slice(0, 3).map((item) => ({
          id: item._id,
          title: item.title,
          quote: item.message,
          rating: item.rating,
          relatedRequestLabel: item.relatedRequestLabel,
          name: item.userName,
          role:
            item.userRole === "volunteer"
              ? "Verified Volunteer"
              : "Verified Donor",
          initials: getInitials(item.userName),
        }))
      : testimonials.map((t) => ({
          id: t.name,
          quote: t.quote,
          name: t.name,
          role: t.role,
          initials: t.initials,
        }));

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
        ) : (
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {stories.map((story, index) => (
              <Reveal key={story.id} delay={index * 0.06} className="h-full">
                <Card className="h-full justify-between gap-5 rounded-md border-line border-t-2 border-t-thread bg-paper p-6">
                  <div className="flex flex-col gap-2.5">
                    {story.rating && (
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 rounded border border-thread/30 bg-thread-soft px-2 py-0.5 font-mono text-[11px] font-semibold text-thread-ink">
                          <Star className="size-3 fill-current" />
                          {story.rating}/5
                        </span>
                        {story.relatedRequestLabel && (
                          <span className="font-mono text-[11px] font-medium text-ink-muted">
                            {story.relatedRequestLabel}
                          </span>
                        )}
                      </div>
                    )}
                    {story.title && (
                      <p className="text-sm font-semibold text-ink">
                        {story.title}
                      </p>
                    )}
                    <p className="text-sm leading-[1.6] text-pretty text-ink-muted">
                      {story.quote}
                    </p>
                  </div>
                  <div className="flex flex-col gap-3">
                    <Separator />
                    <div className="flex items-center gap-3">
                      <span
                        className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-thread-soft font-mono text-xs leading-[1.4] font-medium text-thread-ink"
                        aria-hidden="true"
                      >
                        {story.initials}
                      </span>
                      <div>
                        <p className="text-sm leading-[1.4] font-medium tracking-[-0.005em] text-ink">
                          {story.name}
                        </p>
                        <p className="text-xs leading-[1.4] font-medium text-ink-muted">
                          {story.role}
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
