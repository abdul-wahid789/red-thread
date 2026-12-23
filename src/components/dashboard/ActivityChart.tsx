"use client";

import { motion } from "motion/react";
import type { MonthlyActivityPoint } from "@/lib/api/dashboard";

interface ActivityChartProps {
  data: MonthlyActivityPoint[];
  subtitle: string;
}

export function ActivityChart({ data, subtitle }: ActivityChartProps) {
  const maxTotal = Math.max(
    1,
    ...data.map((point) => point.completed + point.pending)
  );

  return (
    <article className="flex flex-col justify-between gap-4 rounded-lg border border-line bg-paper p-5">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-[17px] leading-[1.3] font-semibold tracking-[-0.02em] text-ink">
            6-Month Activity
          </h2>
          <p className="text-xs leading-[1.4] font-medium text-ink-muted">
            {subtitle}
          </p>
        </div>
        <span className="rounded-[4px] border border-line bg-surface px-2 py-0.5 font-mono text-xs font-medium text-ink tabular-nums">
          {new Date().getFullYear()}
        </span>
      </div>

      <div className="grid h-40 grid-cols-6 items-end gap-2 border-b border-line pt-4 pb-2">
        {data.map((point, index) => {
          const total = point.completed + point.pending;
          const heightPct = total === 0 ? 6 : Math.max(14, (total / maxTotal) * 100);
          const hasCompleted = point.completed > 0;

          return (
            <div
              key={point.month}
              className="flex h-full flex-col items-center justify-end gap-1.5"
            >
              <span className="font-mono text-[11px] font-medium text-ink-muted tabular-nums">
                {total}
              </span>
              <div className="flex h-24 w-full max-w-[30px] items-end justify-center">
                <motion.div
                  initial={{ height: "0%" }}
                  animate={{ height: `${heightPct}%` }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  title={`${point.month}: ${point.completed} completed, ${point.pending} active/pending`}
                  className={`w-full rounded-t-sm ${
                    hasCompleted
                      ? "bg-thread"
                      : "border border-line bg-surface"
                  }`}
                />
              </div>
              <span className="font-mono text-xs font-medium text-ink-muted">
                {point.month}
              </span>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between text-xs font-medium text-ink-muted">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block size-2.5 rounded-[2px] bg-thread" />
          Completed
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block size-2.5 rounded-[2px] border border-line bg-surface" />
          Pending / Active
        </span>
      </div>
    </article>
  );
}
