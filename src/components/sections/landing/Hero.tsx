import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PressFeedback } from "@/components/motion/PressFeedback";
import { HERO_FACTS } from "./content";
import { HeroIllustration } from "./HeroIllustration";
import { container, primaryCta, textLink } from "./styles";

/** Staggered CSS entrance (see `.landing-rise` in globals.css). */
const rise = (delayMs: number) => ({ animationDelay: `${delayMs}ms` });

/**
 * Landing banner: a typographic poster with the clinic line illustration.
 * Primary CTA → /register, secondary link → /search (FR-P2).
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="overflow-hidden pt-9 sm:pt-12 lg:pt-14">
      <div className={container}>
        <h1
          id="hero-heading"
          className="landing-rise text-[clamp(2.75rem,6.8vw,6rem)] leading-[0.95] font-semibold tracking-[-0.04em] text-ink"
        >
          <span className="block">Your blood has</span>
          <span className="block">somewhere to be.</span>
        </h1>

        <div className="mt-5 grid gap-x-8 gap-y-6 lg:mt-1 lg:grid-cols-12 lg:items-end">
          <div
            style={rise(60)}
            className="landing-rise lg:col-span-5 lg:pb-11"
          >
            <p className="max-w-[27rem] text-[17px] leading-[1.62] text-ink-muted">
              Join RedThread and your blood can reach a named patient at a
              hospital in Bangladesh — one request, one compatible donor, one
              thread at a time.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <PressFeedback>
                <Link href="/register" className={primaryCta}>
                  Join as a donor
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </PressFeedback>
              <Link href="/search" className={textLink}>
                Search donors
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-7 lg:-mt-20 xl:-mt-24">
            <div style={rise(120)} className="landing-rise">
              <HeroIllustration />
            </div>

            {/* Taped sample slip — synthetic, labelled */}
            {/* <figure
              style={rise(180)}
              className="landing-rise absolute bottom-[7%] left-0 flex -rotate-3 flex-col gap-0.5 rounded-md border border-line bg-paper px-3.5 py-2.5 sm:bottom-[9%] sm:px-4 sm:py-3"
            >
              <figcaption className="text-[11px] leading-4 font-medium text-ink-muted">
                Sample request
              </figcaption>
              <span className="font-mono text-[13px] leading-5 font-medium tracking-[-0.01em] text-ink sm:text-[15px]">
                B- · Savar, Dhaka
              </span>
              <span className="font-mono text-[11px] leading-4 text-ink-muted sm:text-xs">
                Today · 10:30 AM
              </span>
            </figure> */}
          </div>
        </div>

        {/* Fact rail */}
        <dl
          style={rise(240)}
          className="landing-rise mt-10 grid gap-x-6 gap-y-4 border-t border-line pt-5 pb-8 sm:grid-cols-3 lg:mt-2 lg:pb-10"
        >
          {HERO_FACTS.map((fact) => (
            <div key={fact.value} className="flex items-baseline gap-2.5">
              <dt className="font-mono text-[22px] leading-none font-medium tracking-[-0.02em] text-ink">
                {fact.value}
              </dt>
              <dd className="text-[13px] leading-snug text-ink-muted">
                {fact.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
