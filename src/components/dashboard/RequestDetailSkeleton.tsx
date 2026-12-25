import { Skeleton } from "@/components/ui/skeleton";

export function RequestDetailSkeleton() {
  return (
    <div
      className="flex flex-col gap-5"
      aria-label="Loading donation request"
    >
      {/* Case Header Banner Skeleton */}
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-line bg-paper p-6 sm:flex-row sm:items-center sm:p-7">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-24 rounded-full" />
            <Skeleton className="h-5 w-20 rounded-full" />
          </div>
          <Skeleton className="h-8 w-64 sm:w-80" />
          <div className="flex flex-wrap items-center gap-4">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-4 w-28" />
          </div>
        </div>

        {/* Blood Group Tile Skeleton */}
        <div className="flex shrink-0 items-center gap-4 rounded-xl border border-line bg-surface px-5 py-4 sm:flex-col sm:gap-2">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-9 w-14" />
          <Skeleton className="h-3.5 w-24" />
        </div>
      </div>

      {/* 2-Column Body Skeleton */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column */}
        <div className="flex flex-col gap-5 lg:col-span-8">
          {/* Clinical & Dispatch Details */}
          <div className="rounded-xl border border-line bg-paper p-5 sm:p-6">
            <Skeleton className="h-3.5 w-44" />
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Skeleton className="h-[72px] w-full rounded-lg" />
              <Skeleton className="h-[72px] w-full rounded-lg" />
              <Skeleton className="h-[88px] w-full rounded-lg sm:col-span-2" />
            </div>
          </div>

          {/* Request Message */}
          <div className="rounded-xl border border-line bg-paper p-5 sm:p-6">
            <Skeleton className="h-3.5 w-52" />
            <Skeleton className="mt-3 h-24 w-full rounded-lg" />
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-5 lg:col-span-4">
          {/* Units Fulfillment & Action */}
          <div className="flex flex-col gap-4 rounded-xl border border-line bg-paper p-5">
            <div className="flex items-center justify-between">
              <Skeleton className="h-3.5 w-32" />
              <Skeleton className="h-3.5 w-16" />
            </div>
            <Skeleton className="h-2 w-full rounded-full" />
            <Skeleton className="h-3.5 w-48" />
            <div className="border-t border-line pt-4">
              <Skeleton className="h-11 w-full rounded-md" />
            </div>
          </div>

          {/* Requested By */}
          <div className="flex flex-col gap-3 rounded-xl border border-line bg-paper p-5">
            <Skeleton className="h-3.5 w-24" />
            <div className="flex items-center gap-3">
              <Skeleton className="size-10 shrink-0 rounded-full" />
              <div className="flex flex-1 flex-col gap-1.5">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-44" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
