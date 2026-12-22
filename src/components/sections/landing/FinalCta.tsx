import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PressFeedback } from "@/components/motion/PressFeedback";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import { container, primaryCtaOnInk, textLinkOnInk } from "./styles";

/** Closing band on flat ink: the page's second and last red primary action. */
export function FinalCta() {
  return (
    <section aria-labelledby="final-cta-heading" className="bg-ink text-white">
      <div
        className={cn(
          container,
          "flex flex-col items-center gap-5 py-16 text-center lg:py-24"
        )}
      >
        <Reveal className="flex flex-col items-center gap-4">
          <h2
            id="final-cta-heading"
            className="text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-balance text-white"
          >
            Ready to connect the thread?
          </h2>
          <p className="max-w-[36rem] text-[15px] leading-[1.65] text-white/70 text-pretty">
            Connected by kindness. Bound by life. Create an account to post a
            request or pledge to donate — one request, one accountable donor.
          </p>
        </Reveal>

        <Reveal
          delay={0.08}
          className="mt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-4"
        >
          <PressFeedback>
            <Link href="/sign-up" className={primaryCtaOnInk}>
              Create an account
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </PressFeedback>
          <Link href="/sign-in" className={textLinkOnInk}>
            Sign in
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
