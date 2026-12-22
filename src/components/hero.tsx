import Image from "next/image";
import Link from "next/link";
import { Clock, Droplet, ShieldCheck } from "lucide-react";
import heroImage from "@/assets/images/hero.jpg";

const stats = [
  {
    label: "Open Requests",
    value: "40",
    detail: "live",
  },
  {
    label: "Avg. Volunteer Match",
    value: "6 min",
    detail: "clock",
  },
  {
    label: "Safe Cooldown",
    value: "90 days",
    detail: "shield",
  },
] as const;

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-line bg-ink">
      <Image
        src={heroImage}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-35"
      />
      <div
        className="absolute inset-0 bg-linear-to-br from-ink/95 via-[#7F1D1D]/85 to-thread/70"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-6 px-5 pt-14 pb-14 text-center sm:px-6 lg:px-8 lg:pt-20">
        {/* Brand thread motif */}
        <div className="flex items-center justify-center" aria-hidden="true">
          <svg width="112" height="16" viewBox="0 0 112 16" fill="none">
            <circle cx="8" cy="8" r="4" fill="#FFFFFF" />
            <path
              d="M12 8H100"
              stroke="#DC2626"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle
              cx="104"
              cy="8"
              r="4"
              stroke="#FFFFFF"
              strokeWidth="1.75"
            />
          </svg>
        </div>

        <p className="inline-flex items-center gap-2 rounded-full border border-paper/20 bg-paper/10 px-3 py-1 text-balance text-xs leading-[1.4] font-medium tracking-wider text-paper uppercase">
          REDTHREAD · CONNECTED BY KINDNESS. BOUND BY LIFE.
        </p>

        <h1 className="max-w-3xl text-balance text-[28px] leading-[34px] font-semibold tracking-[-0.025em] text-paper lg:text-[40px] lg:leading-[44px] lg:tracking-[-0.03em]">
          Every drop accounted for. Every match dispatched on time.
        </h1>

        <p className="max-w-xl text-pretty text-sm leading-[1.6] text-paper/90">
          RedThread connects verified blood donors, urgent hospital requests,
          and volunteer coordinators in one calm, accountable dispatch network.
        </p>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Link
            href="/register"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-thread px-6 text-sm leading-[1.4] font-medium tracking-[-0.005em] text-on-thread transition-colors duration-150 ease-out hover:bg-thread-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper focus-visible:ring-offset-2 focus-visible:ring-offset-ink motion-reduce:transition-none"
          >
            <Droplet className="size-4" aria-hidden="true" />
            Offer Blood
          </Link>
          <Link
            href="/blood-requests"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-paper px-6 text-sm leading-[1.4] font-medium tracking-[-0.005em] text-ink transition-colors duration-150 ease-out hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper focus-visible:ring-offset-2 focus-visible:ring-offset-ink motion-reduce:transition-none"
          >
            Request Blood
          </Link>
        </div>

        {/* Live regional pulse */}
        <div className="mt-4 grid w-full max-w-3xl grid-cols-1 gap-3 text-left sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center justify-between rounded-md border border-paper/15 bg-ink/70 p-4"
            >
              <div>
                <p className="text-xs leading-[1.4] font-medium text-paper/75">
                  {stat.label}
                </p>
                <p className="text-2xl leading-[1.1] font-semibold tracking-[-0.025em] text-paper tabular-nums">
                  {stat.value}
                </p>
              </div>

              {stat.detail === "live" && (
                <span className="rounded-[4px] bg-[#FEF2F2] px-2 py-0.5 text-xs leading-[1.4] font-medium text-[#7F1D1D]">
                  Live
                </span>
              )}
              {stat.detail === "clock" && (
                <Clock className="size-5 text-paper/80" aria-hidden="true" />
              )}
              {stat.detail === "shield" && (
                <ShieldCheck
                  className="size-5 text-paper/80"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
