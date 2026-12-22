import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

import { PressFeedback } from "@/components/motion/PressFeedback";
import { HERO_FACTS } from "./content";
import { HeroVisual } from "./HeroVisual";
import { container, primaryCtaOnInk, secondaryCtaOnInk } from "./styles";

/** Staggered CSS entrance (see `.landing-rise` in globals.css). */
const rise = (delayMs: number) => ({ animationDelay: `${delayMs}ms` });

/**
 * Banner (FR-P2): flat ink band with the one red primary action, the two
 * SRS links, the three product facts, and a working sample request card.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-ink text-white"
    >
      <div className={container}>
        <div className="relative">
          <div className="grid grid-cols-1 gap-10 pt-12 pb-10 sm:pt-16 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pt-16 lg:pb-28">
            <div className="relative z-10 min-w-0 lg:col-span-7 lg:pr-4 xl:pr-8">
            {/* Literal brand thread: donor node, red thread, recipient node */}
            <svg
              width="112"
              height="16"
              viewBox="0 0 112 16"
              fill="none"
              aria-hidden="true"
              className="landing-rise"
            >
              <circle cx="8" cy="8" r="4" className="fill-white" />
              <path
                d="M12 8H100"
                className="stroke-thread"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle
                cx="104"
                cy="8"
                r="3.25"
                className="stroke-white"
                strokeWidth="1.75"
              />
            </svg>

            <h1
              id="hero-heading"
              style={rise(60)}
              className="landing-rise mt-6 text-[clamp(2.25rem,4.6vw,3.5rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-balance text-white"
            >
              Every drop accounted for. Every match within reach.
            </h1>

            <p
              style={rise(120)}
              className="landing-rise mt-5 max-w-[33rem] text-base leading-[1.65] text-white/80 sm:text-[17px]"
            >
              RedThread connects people who need blood with compatible donors
              across Bangladesh — by blood group, district and upazila. One
              request, one accountable donor.
            </p>

            <div
              style={rise(180)}
              className="landing-rise mt-8 flex flex-wrap items-center gap-3"
            >
              <PressFeedback>
                <Link href="/sign-up" className={primaryCtaOnInk}>
                  Join as a donor
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </PressFeedback>
              <Link href="/search" className={secondaryCtaOnInk}>
                <Search aria-hidden="true" className="size-4" />
                Search donors
              </Link>
            </div>
          </div>

            <div className="min-w-0 lg:col-span-5">
              <HeroVisual />
            </div>
          </div>
        </div>

        <dl
          style={rise(280)}
          className="landing-rise grid gap-x-8 gap-y-5 border-t border-white/15 py-7 sm:grid-cols-3"
        >
          {HERO_FACTS.map((fact) => (
            <div key={fact.value} className="flex items-baseline gap-2.5">
              <dt className="font-mono text-[22px] leading-none font-medium tracking-[-0.02em] text-white tabular-nums">
                {fact.value}
              </dt>
              <dd className="text-[13px] leading-snug text-white/65">
                {fact.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
