import { Skeleton } from "@/components/ui/skeleton";
import type { DashboardRole } from "@/lib/api/dashboard";

interface OverviewSkeletonProps {
  role?: DashboardRole;
}

function WelcomeBannerSkeleton() {
  return (
    <div className="rounded-lg border border-line bg-paper p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="flex flex-1 flex-col gap-3">
          <Skeleton className="h-3.5 w-48" />
          <Skeleton className="h-8 w-72 max-w-full" />
          <Skeleton className="h-4 w-96 max-w-full" />
        </div>
        <div className="flex gap-3">
          <Skeleton className="h-10 w-44" />
          <Skeleton className="h-10 w-32" />
        </div>
      </div>
    </div>
  );
}

function ChartSkeleton() {
  return (
    <div className="flex h-full flex-col justify-between gap-4 rounded-lg border border-line bg-paper p-5">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-3 w-48" />
        </div>
        <Skeleton className="h-5 w-12" />
      </div>
      <div className="grid h-40 grid-cols-6 items-end gap-2 border-b border-line pb-2">
        <Skeleton className="mx-auto h-12 w-7" />
        <Skeleton className="mx-auto h-20 w-7" />
        <Skeleton className="mx-auto h-16 w-7" />
        <Skeleton className="mx-auto h-24 w-7" />
        <Skeleton className="mx-auto h-14 w-7" />
        <Skeleton className="mx-auto h-28 w-7" />
      </div>
      <div className="flex justify-between">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-28" />
      </div>
    </div>
  );
}

function TableSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-paper">
      <div className="flex items-center justify-between border-b border-line p-5">
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-3 w-64" />
        </div>
        <Skeleton className="h-7 w-28" />
      </div>
      <div className="divide-y divide-line">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
          >
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-5 w-16" />
            <Skeleton className="h-6 w-24" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function OverviewSkeleton({ role = "donor" }: OverviewSkeletonProps) {
  if (role === "admin") {
    return (
      <div
        className="flex flex-col gap-6"
        aria-label="Loading admin overview"
      >
        <WelcomeBannerSkeleton />

        {/* 3 Admin KPI Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-col justify-between gap-4 rounded-lg border border-line bg-paper p-5"
            >
              <div className="flex items-center justify-between">
                <Skeleton className="h-3.5 w-32" />
                <Skeleton className="size-8 rounded-md" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-8 w-24" />
                <Skeleton className="h-3 w-44" />
              </div>
            </div>
          ))}
        </div>

        {/* Analytics Chart + Blood Group Demand */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ChartSkeleton />
          </div>
          <div className="flex flex-col justify-between gap-4 rounded-lg border border-line bg-paper p-5 lg:col-span-5">
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-3 w-44" />
              </div>
              <Skeleton className="h-5 w-10" />
            </div>
            <div className="flex flex-col gap-3.5">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex flex-col gap-1.5">
                  <div className="flex justify-between">
                    <Skeleton className="h-3 w-10" />
                    <Skeleton className="h-3 w-28" />
                  </div>
                  <Skeleton className="h-2 w-full rounded-full" />
                </div>
              ))}
            </div>
            <div className="flex justify-between border-t border-line pt-3">
              <Skeleton className="h-3 w-36" />
              <Skeleton className="h-3 w-24" />
            </div>
          </div>
        </div>

        <TableSkeleton />
      </div>
    );
  }

  if (role === "volunteer") {
    return (
      <div
        className="flex flex-col gap-6"
        aria-label="Loading volunteer overview"
      >
        <WelcomeBannerSkeleton />

        {/* 3 Volunteer KPI Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-col justify-between gap-4 rounded-lg border border-line bg-paper p-5"
            >
              <div className="flex items-center justify-between">
                <Skeleton className="h-3.5 w-32" />
                <Skeleton className="size-8 rounded-md" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-8 w-24" />
                <Skeleton className="h-3 w-44" />
              </div>
            </div>
          ))}
        </div>

        {/* Volume Chart + Volunteer Access Scope */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ChartSkeleton />
          </div>
          <div className="flex flex-col justify-between gap-4 rounded-lg border border-line bg-paper p-5 lg:col-span-5">
            <div className="flex items-start justify-between">
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-3 w-48" />
              </div>
              <Skeleton className="h-5 w-16" />
            </div>
            <div className="flex flex-col gap-2.5">
              <Skeleton className="h-16 w-full rounded-md" />
              <Skeleton className="h-16 w-full rounded-md" />
              <Skeleton className="h-16 w-full rounded-md" />
            </div>
          </div>
        </div>

        <TableSkeleton />
      </div>
    );
  }

  // Donor / User Overview Skeleton
  return (
    <div className="flex flex-col gap-6" aria-label="Loading donor overview">
      <WelcomeBannerSkeleton />

      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-col justify-between gap-4 rounded-lg border border-line bg-paper p-5"
            >
              <div className="flex items-center justify-between">
                <Skeleton className="h-3.5 w-28" />
                <Skeleton className="size-8 rounded-md" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton className="h-8 w-16" />
                <Skeleton className="h-3 w-40" />
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5">
          <ChartSkeleton />
        </div>
      </div>

      <TableSkeleton />
    </div>
  );
}
