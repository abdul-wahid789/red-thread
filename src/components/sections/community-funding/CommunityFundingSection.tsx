import Link from "next/link";
import { CreditCard, Heart, Microscope, Snowflake } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const fundingPillars = [
  {
    title: "Cold-Chain Transport",
    description:
      "Equips regional volunteers with temperature-safe carrier boxes for urgent inter-district unit transfers.",
    icon: Snowflake,
    iconWrap: "bg-thread-soft text-thread",
  },
  {
    title: "Lab Cross-Matching",
    description:
      "Subsidizes rapid infectious-disease screening and compatibility testing for low-income patients.",
    icon: Microscope,
    iconWrap: "bg-surface text-ink",
  },
  {
    title: "Transparent Stripe Ledger",
    description:
      "Every Stripe contribution is logged publicly with donor name, amount, and date for full accountability.",
    icon: CreditCard,
    iconWrap: "bg-success/10 text-success",
  },
] as const;

export function CommunityFundingSection() {
  return (
    <section id="funding" className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-14 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex max-w-2xl flex-col gap-3">
            <Badge className="w-fit border border-thread/20 bg-thread-soft text-[11px] font-semibold tracking-wider text-thread-ink uppercase">
              Community Funding Help
            </Badge>
            <h2 className="text-2xl leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
              Every contribution keeps emergency blood moving.
            </h2>
            <p className="text-sm leading-[1.6] text-pretty text-ink-muted">
              Not everyone can donate blood—financial support funds insulated
              cold-chain kits, subsidized lab cross-matching, and 24/7 volunteer
              dispatch across Bangladesh.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/funding"
              className="uiverse-btn-shine inline-flex h-10 items-center justify-center gap-2 rounded-md bg-thread px-4 text-sm font-medium text-on-thread transition-colors hover:bg-thread-deep"
            >
              <Heart className="size-4" aria-hidden="true" />
              Give Fund Now
            </Link>
            <Link
              href="/funding"
              className="inline-flex h-10 items-center justify-center rounded-md border border-line bg-paper px-4 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              View Funding Ledger
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          {fundingPillars.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 0.06} className="h-full">
                <Card className="uiverse-card h-full gap-4 rounded-xl border-line bg-paper p-6">
                  <span
                    className={`inline-flex size-10 items-center justify-center rounded-lg ${item.iconWrap}`}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-[17px] leading-[1.3] font-semibold tracking-[-0.02em] text-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-[1.6] text-pretty text-ink-muted">
                    {item.description}
                  </p>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
