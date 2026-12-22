import { cn } from "@/lib/utils";

/** Shared layout and control styles for the landing page (DESIGN.md tokens). */

export const container = "mx-auto w-full max-w-[75rem] px-5 sm:px-6 lg:px-8";

export const focusRingInk = cn(
  "outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
);

export const focusRingInkOnPaper = cn(
  "outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
);

const primaryCtaBase = cn(
  "inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-thread px-6 text-sm font-medium tracking-[-0.005em] whitespace-nowrap text-white",
  "outline-none transition-colors duration-150 hover:bg-thread-deep active:bg-thread-deep motion-reduce:transition-none",
  "focus-visible:ring-2 focus-visible:ring-thread focus-visible:ring-offset-2"
);

export const primaryCtaOnInk = cn(primaryCtaBase, "focus-visible:ring-offset-ink");

const secondaryCtaBase = cn(
  "inline-flex h-11 items-center justify-center gap-1.5 rounded-full border px-6 text-sm font-medium tracking-[-0.005em] whitespace-nowrap",
  "outline-none transition-colors duration-150 motion-reduce:transition-none",
  "focus-visible:ring-2 focus-visible:ring-offset-2"
);

export const secondaryCtaOnInk = cn(
  secondaryCtaBase,
  "border-white/25 bg-white/[0.04] text-white hover:border-white/40 hover:bg-white/10",
  "focus-visible:ring-white focus-visible:ring-offset-ink"
);

export const inkButton = cn(
  "inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-ink px-4 text-sm font-medium tracking-[-0.005em] whitespace-nowrap text-white",
  "outline-none transition-colors duration-150 hover:bg-ink/85 motion-reduce:transition-none",
  "focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
);

export const outlineButton = cn(
  "inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-line bg-paper px-4 text-sm font-medium tracking-[-0.005em] whitespace-nowrap text-ink",
  "outline-none transition-colors duration-150 hover:border-ink/25 hover:bg-ink/[0.03] motion-reduce:transition-none",
  "focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
);

export const textLink = cn(
  "inline-flex items-center gap-1.5 rounded-sm text-sm font-medium whitespace-nowrap text-ink underline decoration-ink/45 decoration-1 underline-offset-4",
  "transition-colors duration-150 hover:decoration-ink motion-reduce:transition-none",
  focusRingInk
);

export const textLinkOnInk = cn(
  "inline-flex items-center gap-1.5 rounded-sm text-sm font-medium whitespace-nowrap text-white underline decoration-white/40 decoration-1 underline-offset-4",
  "transition-colors duration-150 hover:decoration-white motion-reduce:transition-none",
  "outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
);

export const sectionTitle =
  "text-[clamp(2rem,3.6vw,3rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-balance text-ink";

export const sectionLead = "text-[15px] leading-[1.65] text-ink-muted text-pretty";
