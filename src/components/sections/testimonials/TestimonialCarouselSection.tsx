/*
 * Uses Uiverse.io card style by gharsh11032000 - https://uiverse.io/gharsh11032000/tidy-termite-70
 * MIT License, Copyright (c) gharsh11032000 (Harsh Gupta)
 */
"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, MessageSquare, Star } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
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

export function TestimonialCarouselSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [items, setItems] = useState<FeedbackItem[] | null>(null);

  useEffect(() => {
    let active = true;
    getPublicFeedback(10)
      .then((data) => {
        if (active) setItems(data);
      })
      .catch(() => {
        if (active) setItems([]);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!api) return;

    const updateSelection = () => {
      setSelectedIndex(api.selectedScrollSnap());
    };

    const frame = window.requestAnimationFrame(updateSelection);
    api.on("select", updateSelection);
    api.on("reInit", updateSelection);

    return () => {
      window.cancelAnimationFrame(frame);
      api.off("select", updateSelection);
      api.off("reInit", updateSelection);
    };
  }, [api]);

  // Auto-scroll every 3.5 seconds (pauses on hover)
  useEffect(() => {
    if (!api || paused || !items || items.length <= 1) return;

    const timer = window.setInterval(() => {
      api.scrollNext();
    }, 3500);

    return () => window.clearInterval(timer);
  }, [api, paused, items]);

  const isLoading = items === null;
  const slides = items ?? [];

  return (
    <section className="border-b border-line bg-surface py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col items-center gap-2 text-center">
          <span className="text-xs font-semibold tracking-wider text-thread uppercase">
            Community Stories
          </span>
          <h2 className="text-2xl leading-[1.15] font-semibold tracking-[-0.025em] text-ink sm:text-3xl">
            Voices across Bangladesh&apos;s blood dispatch network.
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-ink-muted">
            Live feedback from verified donors, volunteer coordinators, and
            families connected through RedThread.
          </p>
        </Reveal>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="flex min-h-[280px] flex-col justify-between rounded-[24px] border border-line bg-paper p-7"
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
              </div>
            ))}
          </div>
        ) : slides.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-[24px] border border-dashed border-line bg-paper p-10 text-center">
            <span className="inline-flex size-10 items-center justify-center rounded-full bg-thread-soft text-thread">
              <MessageSquare className="size-5" aria-hidden="true" />
            </span>
            <p className="text-sm font-semibold text-ink">
              No community testimonials yet
            </p>
            <p className="max-w-md text-xs text-ink-muted">
              Once donors and volunteers submit feedback in their dashboard,
              their stories will auto-scroll here.
            </p>
          </div>
        ) : (
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <Carousel
              setApi={setApi}
              opts={{ align: "start", loop: slides.length > 1 }}
              className="w-full"
            >
              <CarouselContent className="-ml-4 py-4">
                {slides.map((item) => (
                  <CarouselItem
                    key={item._id}
                    className="basis-full pl-4 md:basis-1/2 lg:basis-1/3"
                  >
                    <div className="p-2">
                      <div className="uiverse-tidy-card flex h-full min-h-[290px] flex-col justify-between gap-4 border border-line bg-paper p-7">
                        {/* Header */}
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

                        {/* Footer */}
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
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>

              {slides.length > 1 && (
                <div className="mt-5 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => api?.scrollPrev()}
                    aria-label="Previous testimonial"
                    className="inline-flex size-9 items-center justify-center rounded-full border border-line bg-paper text-ink shadow-xs transition-transform hover:scale-105 hover:border-ink active:scale-95"
                  >
                    <ChevronLeft className="size-4" />
                  </button>

                  <div className="flex items-center gap-2">
                    {slides.map((slide, index) => (
                      <button
                        key={slide._id}
                        type="button"
                        onClick={() => api?.scrollTo(index)}
                        aria-label={`Go to testimonial ${index + 1}`}
                        className={cn(
                          "size-2 rounded-full transition-all",
                          index === selectedIndex
                            ? "w-5 bg-thread"
                            : "bg-ink-muted/35 hover:bg-ink-muted/60"
                        )}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => api?.scrollNext()}
                    aria-label="Next testimonial"
                    className="inline-flex size-9 items-center justify-center rounded-full border border-line bg-paper text-ink shadow-xs transition-transform hover:scale-105 hover:border-ink active:scale-95"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              )}
            </Carousel>
          </div>
        )}
      </div>
    </section>
  );
}
