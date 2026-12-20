"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import {
  REVEAL_ITEM_VARIANTS,
  STAGGER,
  VIEWPORT,
  staggerContainer,
} from "./motion.tokens";

type StaggerTag = "div" | "ul" | "ol" | "dl";
type StaggerItemTag = "div" | "li";

type StaggerGroupProps = {
  children: ReactNode;
  className?: string;
  /** Element to render. Defaults to a div. */
  as?: StaggerTag;
  /** Seconds between each StaggerItem child. */
  stagger?: number;
  /** Seconds before the first child enters. */
  delay?: number;
  id?: string;
  "aria-labelledby"?: string;
  "aria-label"?: string;
};

/**
 * Parent half of the stagger pair. Enters when scrolled into view and cascades
 * `hidden → visible` to its direct StaggerItem children through variants.
 */
export function StaggerGroup({
  children,
  className,
  as = "div",
  stagger = STAGGER.each,
  delay = STAGGER.delayChildren,
  ...rest
}: StaggerGroupProps) {
  const shared = {
    className,
    variants: staggerContainer(stagger, delay),
    initial: "hidden",
    whileInView: "visible",
    viewport: VIEWPORT,
    ...rest,
  } as const;

  switch (as) {
    case "ul":
      return <motion.ul {...shared}>{children}</motion.ul>;
    case "ol":
      return <motion.ol {...shared}>{children}</motion.ol>;
    case "dl":
      return <motion.dl {...shared}>{children}</motion.dl>;
    default:
      return <motion.div {...shared}>{children}</motion.div>;
  }
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  /** Element to render. Use `li` inside StaggerGroup lists. */
  as?: StaggerItemTag;
};

/** Child half of the stagger pair. Inherits its timing from StaggerGroup. */
export function StaggerItem({
  children,
  className,
  as = "div",
}: StaggerItemProps) {
  const shared = { className, variants: REVEAL_ITEM_VARIANTS } as const;

  return as === "li" ? (
    <motion.li {...shared}>{children}</motion.li>
  ) : (
    <motion.div {...shared}>{children}</motion.div>
  );
}
