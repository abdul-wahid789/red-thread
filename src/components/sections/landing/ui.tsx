import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { sectionLead, sectionTitle, textLink, textLinkOnInk } from "./styles";

export function SampleTag({
  children = "Sample data · not live",
  className,
}: {
  children?: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center rounded-[4px] border border-line bg-paper px-2 text-xs leading-none font-medium whitespace-nowrap text-ink-muted",
        className
      )}
    >
      {children}
    </span>
  );
}

export function StatusPill({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "ink" | "outline";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center rounded-[4px] border px-2 text-xs leading-none font-medium whitespace-nowrap",
        tone === "ink" && "border-ink bg-ink text-white",
        tone === "neutral" && "border-line bg-surface text-ink-muted",
        tone === "outline" && "border-line bg-paper text-ink-muted",
        className
      )}
    >
      {children}
    </span>
  );
}

type SectionIntroProps = {
  id?: string;
  title: string;
  lead?: string;
  meta?: ReactNode;
  action?: ReactNode;
  align?: "left" | "center";
  className?: string;
};

export function SectionIntro({
  id,
  title,
  lead,
  meta,
  action,
  align = "left",
  className,
}: SectionIntroProps) {
  const centered = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        !centered && action && "sm:flex-row sm:items-end sm:justify-between sm:gap-8",
        className
      )}
    >
      <div className={cn("max-w-[42rem]", centered && "mx-auto text-center")}>
        <h2 id={id} className={sectionTitle}>
          {title}
        </h2>
        {lead ? (
          <p className={cn(sectionLead, "mt-3 max-w-[38rem]", centered && "mx-auto")}>
            {lead}
          </p>
        ) : null}
        {meta ? (
          <div
            className={cn(
              "mt-4 flex flex-wrap items-center gap-2",
              centered && "justify-center"
            )}
          >
            {meta}
          </div>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function ArrowLink({
  href,
  children,
  className,
  onDark = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  onDark?: boolean;
}) {
  return (
    <Link href={href} className={cn(onDark ? textLinkOnInk : textLink, className)}>
      {children}
      <ArrowRight aria-hidden="true" className="size-4" />
    </Link>
  );
}
