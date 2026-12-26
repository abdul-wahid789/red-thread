import Link from "next/link";
import { Clock, Droplet, ShieldCheck } from "lucide-react";
import { HeroOpenCount } from "./hero-open-count";

const stats = [
  {
    label: "Active Requests",
    value: "0",
    detail: "live",
  },
  {
    label: "Avg. Match Time",
    value: "6 min",
    detail: "clock",
  },
  {
    label: "Safe Donation Gap",
    value: "90 days",
    detail: "shield",
  },
] as const;

export function Hero() {
  return (
    <section
      aria-label="Hero"
      className="relative isolate flex min-h-[80vh] w-full items-center justify-center overflow-hidden bg-[#090D16] py-16 text-white sm:py-24"
    >
      {/* Background landscape video (optimized faststart + poster) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/videos/hero-blood-poster.jpg"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full scale-[1.02] object-cover object-center motion-reduce:hidden"
      >
        <source src="/videos/hero-blood.mp4" type="video/mp4" />
      </video>

      {/* Fallback static poster for prefers-reduced-motion */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 hidden bg-cover bg-center motion-reduce:block"
        style={{ backgroundImage: "url('/videos/hero-blood-poster.jpg')" }}
      />

      {/* Balanced vignette keeping crimson video vivid while guaranteeing text contrast */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#090D16]/75 via-[#090D16]/45 to-[#090D16]/90"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,rgba(185,28,28,0.18),transparent_70%)]"
        aria-hidden="true"
      />

      {/* Centered content container */}
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-6 px-5 text-center sm:px-6 lg:px-8">
        <h1 className="max-w-3xl text-balance text-[32px] leading-[1.1] font-semibold tracking-[-0.03em] text-white drop-shadow-sm sm:text-[44px] lg:text-[52px]">
          Every drop accounted for.
          <span className="mt-1 block bg-gradient-to-r from-red-400 via-rose-300 to-red-400 bg-clip-text text-transparent">
            Every match dispatched on time.
          </span>
        </h1>

        <p className="max-w-xl text-pretty text-sm leading-[1.65] text-slate-200/95 sm:text-base">
          Connecting verified donors, hospitals, and volunteer coordinators
          across Bangladesh with real-time blood group availability.
        </p>

        {/* Primary Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
          <Link
            href="/register"
            className="uiverse-btn-shine inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#DC2626] px-7 text-sm font-semibold tracking-[-0.005em] text-white shadow-[0_10px_28px_-8px_rgba(220,38,38,0.75)] transition-all duration-150 ease-out hover:-translate-y-0.5 hover:bg-[#B91C1C] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#090D16] motion-reduce:transition-none"
          >
            <Droplet className="size-4" aria-hidden="true" />
            Join as a donor
          </Link>
          <Link
            href="/search"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-7 text-sm font-semibold tracking-[-0.005em] text-white backdrop-blur-md transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#090D16] motion-reduce:transition-none"
          >
            Search Donors
          </Link>
        </div>

        {/* Live regional pulse cards */}
        <div className="mt-6 grid w-full max-w-3xl grid-cols-1 gap-3.5 text-left sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group flex items-center justify-between rounded-xl border border-white/15 bg-[#0B1120]/80 p-4 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.6)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-[#0B1120]/90"
            >
              <div>
                <p className="text-[11px] leading-[1.4] font-medium tracking-wider text-slate-400 uppercase">
                  {stat.label}
                </p>
                <p className="mt-1.5 text-2xl leading-none font-semibold tracking-[-0.025em] text-white tabular-nums">
                  {stat.label === "Active Requests" ? (
                    <HeroOpenCount />
                  ) : (
                    stat.value
                  )}
                </p>
              </div>

              {stat.detail === "live" && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/15 px-2.5 py-1 text-[11px] leading-none font-semibold text-red-300">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-red-400" />
                  </span>
                  Live
                </span>
              )}
              {stat.detail === "clock" && (
                <span className="inline-flex size-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-200">
                  <Clock className="size-4" aria-hidden="true" />
                </span>
              )}
              {stat.detail === "shield" && (
                <span className="inline-flex size-9 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/15 text-emerald-300">
                  <ShieldCheck className="size-4" aria-hidden="true" />
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
