"use client";

import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Droplet,
  Info,
  Loader2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export type ToastVariant =
  | "success"
  | "error"
  | "warning"
  | "info"
  | "urgent"
  | "loading";

interface ToastCardProps {
  toastId: string | number;
  variant: ToastVariant;
  title: string;
  description?: string;
}

const variantConfig: Record<
  ToastVariant,
  {
    borderClass: string;
    iconWrapClass: string;
    icon: typeof CheckCircle2;
    spin?: boolean;
  }
> = {
  success: {
    borderClass: "border-l-4 border-l-success",
    iconWrapClass: "bg-success/10 text-success",
    icon: CheckCircle2,
  },
  error: {
    borderClass: "border-l-4 border-l-thread",
    iconWrapClass: "bg-thread-soft text-thread",
    icon: AlertCircle,
  },
  warning: {
    borderClass: "border-l-4 border-l-on-warning-container",
    iconWrapClass: "bg-warning-container text-on-warning-container",
    icon: AlertTriangle,
  },
  info: {
    borderClass: "border-l-4 border-l-ink",
    iconWrapClass: "bg-surface text-ink",
    icon: Info,
  },
  urgent: {
    borderClass: "border-thread/40 border-t-2 border-t-thread bg-thread-soft",
    iconWrapClass: "border border-thread/30 bg-paper text-thread",
    icon: Droplet,
  },
  loading: {
    borderClass: "border-l-4 border-l-ink-muted",
    iconWrapClass: "bg-surface text-ink-muted",
    icon: Loader2,
    spin: true,
  },
};

export function ToastCard({
  toastId,
  variant,
  title,
  description,
}: ToastCardProps) {
  const config = variantConfig[variant];
  const Icon = config.icon;

  return (
    <div
      role={variant === "error" || variant === "urgent" ? "alert" : "status"}
      className={cn(
        "flex w-full min-w-[300px] max-w-[380px] items-start gap-3 rounded-lg border border-line bg-paper p-3.5 text-ink shadow-[0_8px_24px_-12px_rgba(15,23,42,0.22)]",
        config.borderClass
      )}
    >
      <span
        className={cn(
          "inline-flex size-8 shrink-0 items-center justify-center rounded-md",
          config.iconWrapClass
        )}
      >
        <Icon
          className={cn("size-4", config.spin && "animate-spin")}
          aria-hidden="true"
        />
      </span>

      <div className="min-w-0 flex-1 pt-0.5">
        <p className="text-sm leading-[1.35] font-medium text-ink">{title}</p>
        {description && (
          <p className="mt-1 text-xs leading-[1.45] text-ink-muted">
            {description}
          </p>
        )}
      </div>

      {variant !== "loading" && (
        <button
          type="button"
          onClick={() => toast.dismiss(toastId)}
          aria-label="Dismiss notification"
          className="inline-flex size-7 shrink-0 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-surface hover:text-ink"
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
