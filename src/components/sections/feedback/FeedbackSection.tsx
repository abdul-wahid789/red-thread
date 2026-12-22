import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { testimonials } from "./feedback.data";

export function FeedbackSection() {
  return (
    <section className="border-b border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-2xl leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
            Trusted by donors, families, and dispatchers.
          </h2>
          <Link
            href="#how-it-works"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "shrink-0"
            )}
          >
            Read Community Stories
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.06} className="h-full">
              <Card className="h-full justify-between gap-5 rounded-md border-line border-t-2 border-t-thread bg-paper p-6">
                <p className="text-sm leading-[1.6] text-pretty text-ink">
                  {testimonial.quote}
                </p>
                <div className="flex flex-col gap-3">
                  <Separator />
                  <div className="flex items-center gap-3">
                    <span
                      className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-thread-soft font-mono text-xs leading-[1.4] font-medium text-thread-ink"
                      aria-hidden="true"
                    >
                      {testimonial.initials}
                    </span>
                    <div>
                      <p className="text-sm leading-[1.4] font-medium tracking-[-0.005em] text-ink">
                        {testimonial.name}
                      </p>
                      <p className="text-xs leading-[1.4] font-medium text-ink-muted">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
