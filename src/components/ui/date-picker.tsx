"use client";

import { useState } from "react";
import { Popover } from "@base-ui/react/popover";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";

interface DatePickerProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  hasError?: boolean;
  disablePast?: boolean;
}

function parseIsoDate(value: string): Date | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatDisplayDate(value: string): string {
  const parsed = parseIsoDate(value);
  if (!parsed) return "";
  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function DatePicker({
  id,
  value,
  onChange,
  placeholder = "Pick a date",
  hasError = false,
  disablePast = true,
}: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [today, setToday] = useState<Date | undefined>(undefined);
  const selectedDate = parseIsoDate(value);

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen && !today) {
      const current = new Date();
      current.setHours(0, 0, 0, 0);
      setToday(current);
    }
    setOpen(nextOpen);
  };

  return (
    <Popover.Root open={open} onOpenChange={handleOpenChange}>
      <Popover.Trigger
        id={id}
        type="button"
        aria-invalid={hasError}
        className={cn(
          "flex h-10 w-full items-center justify-between gap-2 rounded-md border bg-surface px-3 text-left text-sm transition-colors outline-none focus:bg-paper focus:ring-2",
          hasError
            ? "border-thread focus:border-thread focus:ring-thread/15"
            : "border-line focus:border-ink focus:ring-ink/10"
        )}
      >
        <span
          className={cn(
            "truncate font-mono text-xs sm:text-sm",
            value ? "text-ink" : "font-sans text-ink-muted/60"
          )}
        >
          {value ? formatDisplayDate(value) : placeholder}
        </span>
        <CalendarIcon
          className="size-4 shrink-0 text-ink-muted"
          aria-hidden="true"
        />
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Positioner sideOffset={6} align="start" className="z-50">
          <Popover.Popup className="rounded-xl border border-line bg-paper text-ink shadow-[0_8px_24px_-12px_rgba(15,23,42,0.2)] outline-none transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0">
            <Calendar
              mode="single"
              selected={selectedDate}
              disabled={disablePast && today ? { before: today } : undefined}
              onSelect={(date) => {
                if (date) {
                  onChange(toIsoDate(date));
                  setOpen(false);
                }
              }}
            />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
