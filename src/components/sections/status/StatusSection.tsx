"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  bloodGroupDemand,
  defaultBloodGroup,
} from "./status.data";

export function StatusSection() {
  const [selectedGroup, setSelectedGroup] = useState(defaultBloodGroup);
  const selected =
    bloodGroupDemand.find((item) => item.group === selectedGroup) ??
    bloodGroupDemand[0];

  return (
    <section id="demand" className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
              Current Regional Blood Demand
            </h2>
            <p className="text-sm leading-[1.6] text-ink-muted">
              Tap any blood group to inspect open hospital requests and verified donor matches.
            </p>
          </div>
          <Link
            href="/blood-requests"
            className={cn(
              buttonVariants({ variant: "link", size: "auto" }),
              "shrink-0 gap-1.5 self-start text-sm sm:self-auto"
            )}
          >
            View Urgent Requests
            <ArrowRight aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal delay={0.05}>
          <div
            role="group"
            aria-label="Blood group demand"
            className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8"
          >
            {bloodGroupDemand.map((item) => {
              const isSelected = item.group === selected.group;

              return (
                <Button
                  key={item.group}
                  type="button"
                  variant="outline"
                  size="auto"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedGroup(item.group)}
                  className={cn(
                    "flex h-full w-full flex-col items-start gap-1.5 rounded-md p-3.5 text-left font-normal whitespace-normal",
                    item.urgent
                      ? "border-thread bg-thread-soft hover:bg-thread-soft"
                      : "border-line bg-paper hover:border-ink",
                    isSelected && "ring-2 ring-ink"
                  )}
                >
                  <span className="flex w-full items-center justify-between gap-2">
                    <span
                      className={cn(
                        "text-[17px] leading-[1.3] font-semibold tracking-[-0.02em]",
                        item.urgent ? "text-thread-ink" : "text-ink"
                      )}
                    >
                      {item.group}
                    </span>
                    <Badge
                      variant={item.urgent ? "default" : "ghost"}
                      className={cn(
                        "px-0 text-xs",
                        item.urgent && "px-1.5 py-0.5"
                      )}
                    >
                      {item.urgent ? "Urgent" : "Stable"}
                    </Badge>
                  </span>
                  <span
                    className={cn(
                      "font-mono text-[13px] leading-[1.4] font-medium tabular-nums",
                      item.urgent ? "text-thread-ink" : "text-ink-muted"
                    )}
                  >
                    {item.open} open
                  </span>
                </Button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <Card className="flex flex-col gap-3 rounded-md border-line bg-paper p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <Badge
                variant="outline"
                className="rounded-[4px] border-thread bg-thread-soft px-2.5 py-1 font-mono text-xs text-thread-ink"
              >
                {selected.group}
              </Badge>
              <p className="text-sm leading-[1.6] text-ink-muted tabular-nums">
                <strong className="font-medium text-ink">
                  {selected.open} open requests
                </strong>{" "}
                · Priority: {selected.priority}.
              </p>
            </div>
            <Link
              href="/blood-requests"
              className={cn(
                buttonVariants({ variant: "link", size: "auto" }),
                "shrink-0 gap-1.5 self-start text-sm sm:self-auto"
              )}
            >
              Respond to match
              <ArrowRight aria-hidden="true" />
            </Link>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
