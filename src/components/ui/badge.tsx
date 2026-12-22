import type * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center justify-center rounded-[4px] text-xs leading-[1.4] font-medium whitespace-nowrap tabular-nums transition-colors",
  {
    variants: {
      variant: {
        default: "bg-thread px-1.5 py-0.5 text-on-thread",
        secondary: "border border-line bg-surface px-2 py-0.5 text-ink-muted",
        outline:
          "border border-line bg-paper px-2 py-0.5 text-ink-muted",
        ghost: "bg-transparent text-ink-muted",
        warning:
          "bg-warning-container px-2.5 py-1 text-on-warning-container",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
