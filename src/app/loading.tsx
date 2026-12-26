/*
 * From Uiverse.io by alexruix - https://uiverse.io/alexruix/tame-fly-42
 * MIT License, Copyright (c) alexruix (Alex Ruiz)
 */

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface px-5 text-center">
      <div className="flex flex-col items-center gap-6 pt-12">
        <div
          className="uiverse-step-loader"
          role="status"
          aria-label="Loading RedThread"
        />
        <div className="flex flex-col gap-1.5">
          <h1 className="text-xl font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
            Loading RedThread...
          </h1>
          <p className="max-w-sm text-xs leading-relaxed text-ink-muted sm:text-sm">
            Fetching live blood demand, verified donors, and dispatch updates.
          </p>
        </div>
      </div>
    </div>
  );
}
