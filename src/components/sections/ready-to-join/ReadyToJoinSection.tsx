import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ReadyToJoinSection() {
  return (
    <section className="bg-linear-to-r from-ink via-thread-ink to-ink text-paper">
      <Reveal className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-5 py-14 text-center sm:px-6 lg:px-8">
        <h2 className="text-2xl leading-[1.1] font-semibold tracking-[-0.025em] text-paper">
          Ready to connect the thread?
        </h2>
        <p className="max-w-lg text-sm leading-[1.6] text-pretty text-paper/90">
          <strong className="font-medium text-paper">
            Connected by kindness. Bound by life.
          </strong>{" "}
          Join RedThread as a donor, requester, or verified volunteer today.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/register"
            className={cn(buttonVariants({ size: "xl" }), "focus-visible:ring-paper focus-visible:ring-offset-thread-ink")}
          >
            Get Started Now
          </Link>
          <Link
            href="/sign-in"
            className="rounded-[4px] px-2 py-2 text-sm leading-[1.4] font-medium tracking-[-0.005em] text-paper underline underline-offset-4 transition-colors duration-150 hover:text-paper/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper focus-visible:ring-offset-2 focus-visible:ring-offset-thread-ink"
          >
            Sign In
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
