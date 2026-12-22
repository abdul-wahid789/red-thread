import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

export function ReadyToJoinSection() {
  return (
    <section className="relative isolate overflow-hidden border-t border-white/10 bg-[#0B1120] text-slate-50">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_115%_at_50%_100%,rgba(153,27,27,0.42),transparent_72%)]"
        aria-hidden="true"
      />
      <Reveal className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-4 px-5 py-16 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl leading-[1.1] font-semibold tracking-[-0.025em] text-white sm:text-3xl">
          Ready to connect the thread?
        </h2>
        <p className="max-w-lg text-sm leading-[1.6] text-pretty text-slate-300">
          <strong className="font-medium text-white">
            Connected by kindness. Bound by life.
          </strong>{" "}
          Join RedThread as a donor, requester, or verified volunteer today.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/register"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#DC2626] px-6 text-sm leading-[1.4] font-medium tracking-[-0.005em] text-white shadow-[0_8px_24px_-8px_rgba(220,38,38,0.6)] transition-colors duration-150 ease-out hover:bg-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
          >
            Get Started Now
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link
            href="/login"
            className="inline-flex h-11 items-center justify-center rounded-md border border-white/15 bg-white/5 px-5 text-sm leading-[1.4] font-medium tracking-[-0.005em] text-slate-100 transition-colors duration-150 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1120]"
          >
            Sign In
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
