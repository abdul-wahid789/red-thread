"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Droplet,
  Hospital,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

const protocolFeatures = [
  {
    title: "Screened Donors",
    description:
      "Pre-screened eligibility status and verified 90-day safe donation timelines.",
    icon: Droplet,
  },
  {
    title: "Live Status Updates",
    description:
      "Real-time dispatch tracking from match confirmation to bedside delivery.",
    icon: Activity,
  },
  {
    title: "Verified Hospitals",
    description:
      "Authorized partner medical centers and blood banks across Bangladesh.",
    icon: Hospital,
  },
] as const;

export function SafetyProtocolSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Lazy-play portrait video only when visible in viewport for optimal bandwidth & battery
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          void videoEl.play().catch(() => {});
        } else {
          videoEl.pause();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(videoEl);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="border-b border-line bg-paper py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left: Safety & Protocol Copy */}
        <Reveal className="flex flex-col gap-5 lg:col-span-6">
          <div className="inline-flex w-fit items-center gap-2 text-xs font-semibold tracking-wider text-thread uppercase">
            <Droplet className="size-3.5" aria-hidden="true" />
            Safety &amp; Protocol
          </div>

          <h2 className="text-3xl leading-[1.12] font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
            Verified safety in every drop.
          </h2>

          <p className="max-w-lg text-sm leading-[1.65] text-pretty text-ink-muted sm:text-base">
            Every donation in our network undergoes rigorous tracking and
            clinical validation. We eliminate delays by connecting verified
            donors directly with hospital teams in real time.
          </p>

          <div className="flex flex-col gap-4 pt-1">
            {protocolFeatures.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-thread/20 bg-thread-soft text-thread">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            <Link
              href="#eligibility"
              className="uiverse-btn-shine inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-thread px-6 text-sm font-semibold text-on-thread shadow-sm transition-colors hover:bg-thread-deep"
            >
              Read Safety Guidelines
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* Right: Portrait Video Card */}
        <Reveal delay={0.08} className="lg:col-span-6">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[400px] overflow-hidden rounded-[24px] border border-line bg-surface shadow-xl">
            <video
              ref={videoRef}
              loop
              muted
              playsInline
              preload="none"
              poster="/videos/portrait-blood-poster.jpg"
              aria-label="Blood safety and clinical screening visual"
              className="h-full w-full object-cover"
            >
              <source src="/videos/portrait-blood.mp4" type="video/mp4" />
            </video>

            {/* Bottom Glass Overlay Card */}
            <div className="absolute right-4 bottom-4 left-4 rounded-xl border border-white/40 bg-paper/90 p-4 shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-paper/85">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold tracking-wider text-thread uppercase">
                  Verified Process
                </span>
                <CheckCircle2
                  className="size-4 text-ink-muted"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-1 text-sm leading-snug font-semibold text-ink">
                Screened donors, transparent tracking, zero guesswork.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
