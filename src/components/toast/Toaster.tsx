"use client";

import { Toaster } from "sonner";

export function AppToaster() {
  return (
    <Toaster
      position="top-right"
      gap={10}
      duration={4000}
      visibleToasts={4}
    />
  );
}
