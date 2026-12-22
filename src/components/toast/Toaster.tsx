"use client";

import { Toaster } from "sonner";
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  Loader2,
  XCircle,
} from "lucide-react";

export function AppToaster() {
  return (
    <Toaster
      position="top-right"
      expand={false}
      closeButton
      duration={4000}
      icons={{
        success: <CheckCircle2 className="size-4 text-success" aria-hidden="true" />,
        error: <XCircle className="size-4 text-thread" aria-hidden="true" />,
        warning: (
          <AlertTriangle
            className="size-4 text-on-warning-container"
            aria-hidden="true"
          />
        ),
        info: <Info className="size-4 text-ink" aria-hidden="true" />,
        loading: (
          <Loader2
            className="size-4 animate-spin text-ink-muted"
            aria-hidden="true"
          />
        ),
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-full items-start gap-3 rounded-lg border border-line bg-paper p-3.5 text-sm text-ink shadow-[0_8px_24px_-12px_rgba(15,23,42,0.18)]",
          title: "text-sm font-medium leading-[1.4] text-ink",
          description: "mt-0.5 text-xs leading-[1.5] text-ink-muted",
          closeButton:
            "ml-auto inline-flex size-6 shrink-0 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-surface hover:text-ink",
          success: "border-success/30 bg-paper",
          error: "border-thread/30 bg-thread-soft/60",
          warning: "border-on-warning-container/20 bg-warning-container/70",
          info: "border-line bg-paper",
        },
      }}
    />
  );
}
