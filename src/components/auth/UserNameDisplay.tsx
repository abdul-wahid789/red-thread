import { cn } from "@/lib/utils";

import type { UserNameDisplayProps } from "./navbar-auth.types";

/** Renders the signed-in user's name, falling back to "Guest". */
export function UserNameDisplay({ name, className }: UserNameDisplayProps) {
  const displayName = name?.trim() || "Guest";

  return (
    <span className={cn("block truncate text-sm font-medium text-ink", className)}>
      {displayName}
    </span>
  );
}
