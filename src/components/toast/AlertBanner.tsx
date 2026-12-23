import type { ReactNode } from "react";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
} from "lucide-react";
import { cn } from "@/lib/utils";

type BannerVariant = "success" | "warning" | "info" | "error";

interface AlertBannerProps {
  variant?: BannerVariant;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

const bannerStyles: Record<
  BannerVariant,
  { wrap: string; icon: typeof Info }
> = {
  success: {
    wrap: "border-success/30 bg-success/10 text-success",
    icon: CheckCircle2,
  },
  warning: {
    wrap: "border-on-warning-container/25 bg-warning-container text-on-warning-container",
    icon: AlertTriangle,
  },
  info: {
    wrap: "border-line bg-paper text-ink",
    icon: Info,
  },
  error: {
    wrap: "border-thread/30 bg-thread-soft text-thread-ink",
    icon: AlertCircle,
  },
};

export function AlertBanner({
  variant = "info",
  title,
  description,
  action,
  className,
}: AlertBannerProps) {
  const { wrap, icon: Icon } = bannerStyles[variant];

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={cn(
        "flex flex-col justify-between gap-3 rounded-md border p-4 sm:flex-row sm:items-center",
        wrap,
        className
      )}
    >
      <div className="flex items-start gap-3">
        <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <div>
          <p className="text-sm font-medium">{title}</p>
          {description && (
            <p className="mt-0.5 text-xs opacity-90">{description}</p>
          )}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
