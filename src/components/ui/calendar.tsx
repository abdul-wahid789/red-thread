"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";
import { cn } from "@/lib/utils";

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        months: "flex flex-col gap-4",
        month: "flex flex-col gap-4",
        month_caption: "relative flex h-8 items-center justify-center",
        caption_label: "text-sm font-semibold text-ink",
        nav: "flex items-center gap-1",
        button_previous:
          "absolute left-0 inline-flex size-8 items-center justify-center rounded-md border border-line bg-surface text-ink-muted transition-colors hover:border-ink hover:text-ink",
        button_next:
          "absolute right-0 inline-flex size-8 items-center justify-center rounded-md border border-line bg-surface text-ink-muted transition-colors hover:border-ink hover:text-ink",
        month_grid: "w-full border-collapse",
        weekdays: "grid grid-cols-7 gap-1",
        weekday:
          "flex h-8 w-9 items-center justify-center text-[11px] font-medium text-ink-muted",
        weeks: "mt-1 flex flex-col gap-1",
        week: "grid grid-cols-7 gap-1",
        day: "flex size-9 items-center justify-center p-0 text-center text-sm",
        day_button:
          "inline-flex size-9 cursor-pointer items-center justify-center rounded-md font-mono text-xs font-medium text-ink transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink",
        selected:
          "[&>button]:bg-thread [&>button]:text-on-thread [&>button]:hover:bg-thread-deep",
        today:
          "[&>button]:border [&>button]:border-thread/50 [&>button]:bg-thread-soft [&>button]:text-thread-ink",
        outside: "[&>button]:text-ink-muted/40",
        disabled:
          "[&>button]:pointer-events-none [&>button]:text-ink-muted/30",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === "left" ? (
            <ChevronLeft className="size-4" aria-hidden="true" />
          ) : (
            <ChevronRight className="size-4" aria-hidden="true" />
          ),
      }}
      {...props}
    />
  );
}

export { Calendar };
