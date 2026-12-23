"use client";

import { useEffect, useState } from "react";
import { AnimatedNumber } from "@/components/dashboard/AnimatedNumber";
import { getPublicDemandSummary } from "@/lib/api/donation-requests";

export function HeroOpenCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    getPublicDemandSummary()
      .then((data) => {
        if (active) setCount(data.totalOpenRequests);
      })
      .catch(() => {
        if (active) setCount(0);
      });
    return () => {
      active = false;
    };
  }, []);

  if (count === null) {
    return (
      <span
        aria-label="Loading open requests"
        className="inline-block h-7 w-12 animate-pulse rounded bg-white/15 align-middle"
      />
    );
  }

  return <AnimatedNumber value={count} />;
}
