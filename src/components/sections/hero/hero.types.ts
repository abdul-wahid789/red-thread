/**
 * Prop contracts for the landing Hero slots.
 * Copy lives in hero.content.ts; timings live in hero.motion.ts.
 */

export type HeroActionTone = "primary" | "secondary";

export interface HeroAction {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly tone: HeroActionTone;
}

export interface HeroActionSet {
  readonly primary: HeroAction;
  readonly secondary: HeroAction;
  readonly note?: string;
}

/** Signed-out vs signed-in CTA targets (FR-P2 + Navbar CTA mapping). */
export interface HeroActionMatrix {
  readonly guest: HeroActionSet;
  readonly authenticated: HeroActionSet;
}

export interface HeroHeadlineContent {
  /** Rendered as separate blocks inside the single <h1>. */
  readonly lines: readonly string[];
  readonly subcopy: string;
}

/* ---------- Slot props ---------- */

export interface HeroEyebrowContent {
  /** Short context tag, e.g. the sample/listing kind. */
  readonly label: string;
  /** Current status or live-urgency cue. */
  readonly status: string;
  readonly live?: boolean;
}

export type HeroEyebrowProps = HeroEyebrowContent;

export interface HeroHeadlineProps extends HeroHeadlineContent {
  /** id referenced by the section's aria-labelledby. */
  readonly id: string;
}

export interface HeroActionsProps {
  readonly primary: HeroAction;
  readonly secondary: HeroAction;
  readonly note?: string;
}

export interface HeroRequestRecipient {
  readonly name: string;
  readonly hospital: string;
  readonly upazila: string;
  readonly district: string;
  readonly dateLabel: string;
  readonly timeLabel: string;
}

export interface HeroRequestCompatibility {
  readonly label: string;
  readonly groups: readonly string[];
  readonly rule: string;
}

export interface HeroRequestLifecycle {
  readonly label: string;
  readonly steps: readonly string[];
  readonly current: string;
}

export interface HeroThreadLabels {
  readonly fromLabel: string;
  readonly toLabel: string;
}

export interface HeroVisualLabels {
  readonly figure: string;
  readonly bloodGroup: string;
}

export interface HeroVisualContent {
  readonly eyebrow: HeroEyebrowContent;
  readonly bloodGroup: string;
  readonly recipient: HeroRequestRecipient;
  readonly compatibility: HeroRequestCompatibility;
  readonly lifecycle: HeroRequestLifecycle;
  readonly thread: HeroThreadLabels;
  readonly labels: HeroVisualLabels;
  /** Sits outside the card as a <figcaption>; flags sample data. */
  readonly caption: string;
}

export interface HeroVisualProps {
  readonly content: HeroVisualContent;
}

/* ---------- Composition shell ---------- */

export interface HeroViewer {
  readonly name: string;
}

export interface HeroContent {
  readonly headline: HeroHeadlineContent;
  readonly actions: HeroActionMatrix;
  readonly visual: HeroVisualContent;
}

export interface HeroProps {
  /** Auth slot mirroring Navbar: pass null/undefined when signed out. */
  readonly user?: HeroViewer | null;
  /** Defaults to HERO_CONTENT; inject a variant without editing any slot. */
  readonly content?: HeroContent;
}
