import Image from "next/image";
import Link from "next/link";
import { Clock, Droplet, ShieldCheck } from "lucide-react";
import heroImage from "@/assets/images/hero.jpg";
import { HeroOpenCount } from "./hero-open-count";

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
    <section className="relative isolate overflow-hidden border-b border-line bg-[#0B1120] text-slate-50">
      <Image
        src={heroImage}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-25 mix-blend-luminosity"
      />
      {/* Light mode: diagonal slate-to-crimson gradient; Dark mode: deep slate vignette */}
      <div
        className="absolute inset-0 bg-linear-to-br from-[#0F172A]/95 via-[#7F1D1D]/85 to-[#DC2626]/70 dark:bg-linear-to-b dark:from-[#0B1120]/90 dark:via-[#0F172A]/80 dark:to-[#0B1120]/95"
        aria-hidden="true"
      />
      {/* Dark mode radial crimson ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 hidden bg-[radial-gradient(ellipse_75%_55%_at_50%_20%,rgba(153,27,27,0.38),transparent_70%)] dark:block"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-6 px-5 pt-14 pb-14 text-center sm:px-6 lg:px-8 lg:pt-20">
        {/* Brand thread motif */}
        <div className="flex items-center justify-center" aria-hidden="true">
          {/* <svg width="112" height="16" viewBox="0 0 112 16" fill="none">
            <circle cx="8" cy="8" r="4" fill="#F8FAFC" />
            <path
              d="M12 8H100"
              stroke="#EF4444"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle
              cx="104"
              cy="8"
              r="4"
              stroke="#F8FAFC"
              strokeWidth="1.75"
            />
          </svg> */}
        </div>

        {/* <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-balance text-xs leading-[1.4] font-medium tracking-wider text-slate-200 uppercase backdrop-blur-xs">
          REDTHREAD · CONNECTED BY KINDNESS. BOUND BY LIFE.
        </p> */}

        <h1 className="max-w-3xl text-balance text-[28px] leading-[34px] font-semibold tracking-[-0.025em] text-white lg:text-[40px] lg:leading-[44px] lg:tracking-[-0.03em]">
          Every drop accounted for. Every match dispatched on time.
        </h1>

        <p className="max-w-xl text-pretty text-sm leading-[1.6] text-slate-300">
          RedThread connects verified blood donors, urgent hospital requests,
          and volunteer coordinators in one calm, accountable dispatch network.
        </p>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Link
            href="/register"
            className="uiverse-btn-shine inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#DC2626] px-6 text-sm leading-[1.4] font-medium tracking-[-0.005em] text-white shadow-[0_8px_24px_-8px_rgba(220,38,38,0.6)] transition-all duration-150 ease-out hover:-translate-y-0.5 hover:bg-[#B91C1C] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120] motion-reduce:transition-none"
          >
            <Droplet className="size-4" aria-hidden="true" />
            Join as a donor
          </Link>
          <Link
            href="/search"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-white px-6 text-sm leading-[1.4] font-medium tracking-[-0.005em] text-[#0F172A] transition-colors duration-150 ease-out hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120] dark:border dark:border-white/15 dark:bg-white/10 dark:text-white dark:backdrop-blur-xs dark:hover:bg-white/15 motion-reduce:transition-none"
          >
            Search Donors
          </Link>
        </div>

        {/* Live regional pulse */}
        <div className="mt-4 grid w-full max-w-3xl grid-cols-1 gap-3 text-left sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0F172A]/80 p-4 backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25"
            >
              <div>
                <p className="text-xs leading-[1.4] font-medium text-slate-400">
                  {stat.label}
                </p>
                <p className="text-2xl leading-[1.1] font-semibold tracking-[-0.025em] text-white tabular-nums">
                  {stat.label === "Open Requests" ? (
                    <HeroOpenCount />
                  ) : (
                    stat.value
                  )}
                </p>
              </div>

              {stat.detail === "live" && (
                <span className="inline-flex items-center gap-1.5 rounded-[4px] border border-red-400/25 bg-red-500/15 px-2 py-0.5 text-xs leading-[1.4] font-medium text-red-200">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-red-400" />
                  </span>
                  Live
                </span>
              )}
              {stat.detail === "clock" && (
                <Clock className="size-5 text-slate-300" aria-hidden="true" />
              )}
              {stat.detail === "shield" && (
                <ShieldCheck
                  className="size-5 text-slate-300"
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
