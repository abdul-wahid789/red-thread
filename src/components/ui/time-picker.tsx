"use client";

import { useState } from "react";
import { Popover } from "@base-ui/react/popover";
import { Clock, Moon, Sun, Sunrise, Sunset } from "lucide-react";
import { cn } from "@/lib/utils";

interface TimePickerProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  hasError?: boolean;
}

const quickSlots = [
  { label: "Morning", time: "09:00", display: "09:00 AM", icon: Sunrise },
  { label: "Midday", time: "12:00", display: "12:00 PM", icon: Sun },
  { label: "Afternoon", time: "15:00", display: "03:00 PM", icon: Sun },
  { label: "Evening", time: "18:00", display: "06:00 PM", icon: Sunset },
  { label: "Night", time: "21:00", display: "09:00 PM", icon: Moon },
] as const;

const hours12 = [
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "10",
  "11",
  "12",
];

const minutesList = ["00", "05", "10", "15", "20", "25", "30", "35", "40", "45", "50", "55"];

function parse24h(value: string): {
  hour12: string;
  minute: string;
  period: "AM" | "PM";
} {
  if (!/^\d{2}:\d{2}$/.test(value)) {
    return { hour12: "09", minute: "00", period: "AM" };
  }
  const [hStr, mStr] = value.split(":");
  const h24 = Number(hStr);
  const period: "AM" | "PM" = h24 >= 12 ? "PM" : "AM";
  const h12Num = h24 % 12 === 0 ? 12 : h24 % 12;
  return {
    hour12: String(h12Num).padStart(2, "0"),
    minute: mStr,
    period,
  };
}

function to24h(hour12: string, minute: string, period: "AM" | "PM"): string {
  let h = Number(hour12) % 12;
  if (period === "PM") h += 12;
  return `${String(h).padStart(2, "0")}:${minute}`;
}

function format12h(value: string): string {
  if (!/^\d{2}:\d{2}$/.test(value)) return "";
  const { hour12, minute, period } = parse24h(value);
  return `${hour12}:${minute} ${period}`;
}

export function TimePicker({
  id,
  value,
  onChange,
  placeholder = "Select time",
  hasError = false,
}: TimePickerProps) {
  const [open, setOpen] = useState(false);
  const { hour12, minute, period } = parse24h(value);

  const updatePart = (
    nextHour: string,
    nextMinute: string,
    nextPeriod: "AM" | "PM"
  ) => {
    onChange(to24h(nextHour, nextMinute, nextPeriod));
  };

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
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
          {value ? format12h(value) : placeholder}
        </span>
        <Clock className="size-4 shrink-0 text-ink-muted" aria-hidden="true" />
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Positioner sideOffset={6} align="end" className="z-50">
          <Popover.Popup className="w-[300px] rounded-xl border border-line bg-paper p-3.5 text-ink shadow-[0_8px_24px_-12px_rgba(15,23,42,0.2)] outline-none transition-opacity duration-150 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0">
            {/* Quick Hospital Windows */}
            <div className="mb-3">
              <p className="mb-2 text-[11px] font-medium tracking-wider text-ink-muted uppercase">
                Quick Slots
              </p>
              <div className="flex flex-wrap gap-1.5">
                {quickSlots.map((slot) => {
                  const Icon = slot.icon;
                  const active = value === slot.time;
                  return (
                    <button
                      key={slot.time}
                      type="button"
                      onClick={() => {
                        onChange(slot.time);
                        setOpen(false);
                      }}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors",
                        active
                          ? "border-thread/40 bg-thread-soft text-thread-ink"
                          : "border-line bg-surface text-ink-muted hover:border-ink hover:text-ink"
                      )}
                    >
                      <Icon className="size-3" aria-hidden="true" />
                      {slot.display}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Dial: Hour / Minute / AM-PM */}
            <div className="border-t border-line pt-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[11px] font-medium tracking-wider text-ink-muted uppercase">
                  Custom Time
                </p>
                <span className="font-mono text-xs font-semibold text-thread tabular-nums">
                  {hour12}:{minute} {period}
                </span>
              </div>

              <div className="grid grid-cols-[1fr_1fr_auto] gap-2">
                {/* Hours */}
                <div className="flex max-h-36 flex-col gap-0.5 overflow-y-auto rounded-md border border-line bg-surface p-1">
                  {hours12.map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => updatePart(h, minute, period)}
                      className={cn(
                        "rounded px-2 py-1 text-center font-mono text-xs font-medium transition-colors",
                        h === hour12
                          ? "bg-thread text-on-thread"
                          : "text-ink hover:bg-paper"
                      )}
                    >
                      {h}
                    </button>
                  ))}
                </div>

                {/* Minutes */}
                <div className="flex max-h-36 flex-col gap-0.5 overflow-y-auto rounded-md border border-line bg-surface p-1">
                  {minutesList.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => updatePart(hour12, m, period)}
                      className={cn(
                        "rounded px-2 py-1 text-center font-mono text-xs font-medium transition-colors",
                        m === minute
                          ? "bg-thread text-on-thread"
                          : "text-ink hover:bg-paper"
                      )}
                    >
                      {m}
                    </button>
                  ))}
                </div>

                {/* AM / PM */}
                <div className="flex flex-col gap-1">
                  {(["AM", "PM"] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => updatePart(hour12, minute, p)}
                      className={cn(
                        "flex-1 rounded-md border px-2.5 font-mono text-xs font-semibold transition-colors",
                        p === period
                          ? "border-thread bg-thread-soft text-thread-ink"
                          : "border-line bg-surface text-ink-muted hover:text-ink"
                      )}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (!value) onChange(to24h(hour12, minute, period));
                  setOpen(false);
                }}
                className="mt-3 inline-flex h-8 w-full items-center justify-center rounded-md bg-ink text-xs font-medium text-paper transition-opacity hover:opacity-90"
              >
                Done
              </button>
            </div>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
