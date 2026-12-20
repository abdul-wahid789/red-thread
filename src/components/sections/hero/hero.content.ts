import type { HeroActionMatrix, HeroActionSet, HeroContent } from "./hero.types";

/** Route targets pinned by ideas/requirements.md §5 and docs/srs.md FR-P2. */
export const HERO_ROUTES = {
  register: "/register",
  search: "/search",
  requestBlood: "/dashboard/create-donation-request",
} as const;

/**
 * [TBD] metadata sourced from the spec — nothing here is rendered as a claim.
 * - voice: working direction is plain, factual, calm under urgency (PRODUCT.md).
 * - localization: Bangla is [TBD]; UI copy is English.
 * - liveRequestCount: [TBD — no public count endpoint exists yet], so the
 *   live-urgency cue belongs to the authored sample request only.
 */
export const HERO_META = {
  sources: ["ideas/requirements.md §5 (Home Page)", "docs/srs.md FR-P2"],
  voice: "[TBD] plain, factual, calm under urgency",
  localization: "[TBD] Bangla; English only for now",
  liveRequestCount: "[TBD] authored sample, not a live count",
} as const;

export const HERO_CONTENT: HeroContent = {
  headline: {
    lines: ["Find the right donor.", "Be the right donor."],
    subcopy:
      "RedThread connects blood requests with compatible donors across Bangladesh — by blood group, district, and upazila. One accountable donor per request, checked for compatibility and the 90-day cooldown before any pledge.",
  },
  actions: {
    guest: {
      primary: {
        id: "join-as-donor",
        label: "Join as a donor",
        href: HERO_ROUTES.register,
        tone: "primary",
      },
      secondary: {
        id: "search-donors",
        label: "Search donors",
        href: HERO_ROUTES.search,
        tone: "secondary",
      },
      note: "No account is needed to search donors.",
    },
    authenticated: {
      primary: {
        id: "request-blood",
        label: "Request blood",
        href: HERO_ROUTES.requestBlood,
        tone: "primary",
      },
      secondary: {
        id: "search-donors",
        label: "Search donors",
        href: HERO_ROUTES.search,
        tone: "secondary",
      },
      note: "A request stays pending until one eligible donor pledges.",
    },
  },
  visual: {
    eyebrow: {
      label: "Sample request",
      status: "Awaiting a donor",
      live: true,
    },
    bloodGroup: "B−",
    recipient: {
      name: "Nusrat Jahan",
      hospital: "Enam Medical College Hospital",
      upazila: "Savar",
      district: "Dhaka",
      dateLabel: "Today",
      timeLabel: "10:30 AM",
    },
    compatibility: {
      label: "Compatible donors",
      groups: ["B−", "O−"],
      rule: "Compatibility and the 90-day whole-blood cooldown are checked before a pledge.",
    },
    lifecycle: {
      label: "Request status",
      steps: ["Pending", "In progress", "Done"],
      current: "Pending",
    },
    thread: {
      fromLabel: "Donor",
      toLabel: "Recipient",
    },
    labels: {
      figure: "Illustrative sample blood request",
      bloodGroup: "Blood group",
    },
    caption: "Illustrative sample, not a live listing.",
  },
};

/** Resolves which CTA pair the visitor sees; mirrors the Navbar's CTA mapping. */
export function resolveHeroActions(actions: HeroActionMatrix, signedIn: boolean): HeroActionSet {
  return signedIn ? actions.authenticated : actions.guest;
}
