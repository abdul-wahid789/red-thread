"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Clock } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  getPublicDemandSummary,
  type BloodGroupSummaryItem,
} from "@/lib/api/donation-requests";
import { cn } from "@/lib/utils";
import {
  bloodGroupDemand,
  defaultBloodGroup,
} from "./status.data";

const fallbackGroups: BloodGroupSummaryItem[] = bloodGroupDemand.map((g) => ({
  group: g.group,
  open: 0,
  urgent: false,
  leastTimeHospital: null,
  nearestDate: null,
  nearestTime: null,
  nearestRequestId: null,
}));

export function StatusSection() {
  const [selectedGroup, setSelectedGroup] = useState(defaultBloodGroup);
  const [groups, setGroups] = useState<BloodGroupSummaryItem[] | null>(null);

  useEffect(() => {
    let active = true;
    getPublicDemandSummary()
      .then((data) => {
        if (active && data.groups.length > 0) {
          setGroups(data.groups);
        }
      })
      .catch(() => {
        if (active) setGroups(fallbackGroups);
      });
    return () => {
      active = false;
    };
  }, []);

  const displayGroups = groups ?? fallbackGroups;
  const selected =
    displayGroups.find((item) => item.group === selectedGroup) ??
    displayGroups[0];
  const isLoading = groups === null;

  const respondHref = selected.nearestRequestId
    ? `/blood-requests/${selected.nearestRequestId}`
    : `/blood-requests?bloodGroup=${encodeURIComponent(selected.group)}`;

  return (
    <section id="demand" className="border-b border-line bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl leading-[1.1] font-semibold tracking-[-0.025em] text-ink">
              Current Blood Demand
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
          {isLoading ? (
            <div
              aria-label="Loading blood group demand"
              className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8"
            >
              {bloodGroupDemand.map((item) => (
                <div
                  key={item.group}
                  className="flex flex-col gap-2 rounded-md border border-line bg-paper p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-5 w-8" />
                    <Skeleton className="h-4 w-12" />
                  </div>
                  <Skeleton className="h-4 w-14" />
                </div>
              ))}
            </div>
          ) : (
            <div
              role="group"
              aria-label="Blood group demand"
              className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8"
            >
              {displayGroups.map((item) => {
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
          )}
        </Reveal>

        <Reveal delay={0.1}>
          <Card className="flex flex-col gap-3 rounded-md border-line bg-paper p-4 sm:flex-row sm:items-center sm:justify-between">
            {isLoading ? (
              <div className="flex w-full items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-7 w-10 rounded-[4px]" />
                  <Skeleton className="h-4 w-56" />
                </div>
                <Skeleton className="h-4 w-28" />
              </div>
            ) : (
              <>
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge
                      variant="outline"
                      className="rounded-[4px] border-thread bg-thread-soft px-2.5 py-1 font-mono text-xs text-thread-ink"
                    >
                      {selected.group}
                    </Badge>
                    <p className="text-sm leading-[1.6] text-ink-muted tabular-nums">
                      <strong className="font-medium text-ink">
                        {selected.open}{" "}
                        {selected.open === 1 ? "open request" : "open requests"}
                      </strong>{" "}
                      · Priority:{" "}
                      <span
                        className={cn(
                          "font-medium",
                          selected.urgent ? "text-thread-ink" : "text-ink"
                        )}
                      >
                        {selected.urgent
                          ? "Urgent (within 3h)"
                          : "Standard"}
                      </span>
                      .
                    </p>
                  </div>
                  {selected.leastTimeHospital ? (
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
                      <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                        <Building2 className="size-3.5 text-thread" aria-hidden="true" />
                        Least-time hospital: {selected.leastTimeHospital}
                      </span>
                      {selected.nearestDate && selected.nearestTime && (
                        <span className="inline-flex items-center gap-1 font-mono tabular-nums">
                          <Clock className="size-3.5 text-ink-muted" aria-hidden="true" />
                          {selected.nearestDate} · {selected.nearestTime}
                        </span>
                      )}
                    </div>
                  ) : (
                    <p className="text-xs text-ink-muted">
                      No pending hospital requests for {selected.group} right now.
                    </p>
                  )}
                </div>
                <Link
                  href={respondHref}
                  className={cn(
                    buttonVariants({ variant: "link", size: "auto" }),
                    "shrink-0 gap-1.5 self-start text-sm sm:self-auto"
                  )}
                >
                  Respond to match
                  <ArrowRight aria-hidden="true" />
                </Link>
              </>
            )}
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
