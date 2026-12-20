import { cn } from "@/lib/utils";

/** Shared layout + control styles for the landing page (DESIGN.md tokens). */

export const container = "mx-auto w-full max-w-[75rem] px-5 sm:px-6 lg:px-8";

export const focusRingInk = cn(
  "outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
);

export const focusRingThread = cn(
  "outline-none focus-visible:ring-2 focus-visible:ring-thread focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
);

export const primaryCta = cn(
  "inline-flex h-12 items-center justify-center gap-1.5 rounded-full bg-thread px-6 text-sm font-medium tracking-[-0.005em] whitespace-nowrap text-white",
  "transition-colors duration-150 hover:bg-thread-deep active:bg-thread-deep motion-reduce:transition-none",
  focusRingThread
);

export const secondaryCta = cn(
  "inline-flex h-12 items-center justify-center gap-1.5 rounded-full border border-line bg-paper px-6 text-sm font-medium tracking-[-0.005em] whitespace-nowrap text-ink",
  "transition-colors duration-150 hover:border-ink/25 hover:bg-ink/[0.03] motion-reduce:transition-none",
  focusRingInk
);

export const inkCta = cn(
  "inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-ink px-6 text-sm font-medium tracking-[-0.005em] whitespace-nowrap text-white",
  "transition-colors duration-150 hover:bg-ink/85 disabled:pointer-events-none disabled:opacity-60 motion-reduce:transition-none",
  "outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
);

export const textLink = cn(
  "inline-flex items-center gap-1.5 rounded-sm text-sm font-medium whitespace-nowrap text-ink underline decoration-ink/45 decoration-1 underline-offset-4",
  "transition-colors duration-150 hover:decoration-ink motion-reduce:transition-none",
  focusRingInk
);

export const sectionTitle =
  "text-[clamp(2rem,3.7vw,3rem)] leading-[1.05] font-semibold tracking-[-0.035em] text-balance text-ink";

export const sectionLead = "text-[15px] leading-[1.65] text-ink-muted";

/** Small pill-like meta label (e.g. "Sample listing", "Number TBD"). */
export const metaTag =
  "inline-flex h-6 items-center rounded-[4px] border border-line bg-paper px-2 text-xs leading-none font-medium text-ink-muted";
