"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";

import { cn } from "@/lib/utils";
import { useHeroReveal } from "./hero.motion";
import type { HeroActionTone, HeroActionsProps } from "./hero.types";

const actionBase = cn(
  "inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-sm leading-none font-medium tracking-[-0.005em]",
  "outline-none transition-colors duration-200 ease-out motion-reduce:transition-none",
  "focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
);

const actionToneClass: Record<HeroActionTone, string> = {
  primary: cn(
    actionBase,
    "bg-thread text-white hover:bg-thread-deep active:bg-thread-deep focus-visible:ring-thread"
  ),
  secondary: cn(
    actionBase,
    "border border-line bg-paper text-ink hover:border-ink/25 hover:bg-ink/[0.03] focus-visible:ring-ink"
  ),
};

const actionIcon: Record<HeroActionTone, typeof ArrowRight> = {
  primary: ArrowRight,
  secondary: Search,
};

export function HeroActions({ primary, secondary, note }: HeroActionsProps) {
  const { item } = useHeroReveal();
  const actions = [primary, secondary] as const;

  return (
    <motion.div variants={item} className="mt-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {actions.map((action) => {
          const Icon = actionIcon[action.tone];
          return (
            <Link key={action.id} href={action.href} className={actionToneClass[action.tone]}>
              {action.tone === "secondary" ? (
                <Icon aria-hidden="true" className="size-4 text-ink-muted" />
              ) : null}
              {action.label}
              {action.tone === "primary" ? <Icon aria-hidden="true" className="size-4" /> : null}
            </Link>
          );
        })}
      </div>
      {note ? <p className="mt-4 text-xs leading-relaxed text-ink-muted">{note}</p> : null}
    </motion.div>
  );
}
