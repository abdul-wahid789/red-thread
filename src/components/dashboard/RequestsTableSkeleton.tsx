import { Skeleton } from "@/components/ui/skeleton";

export function RequestsTableSkeleton() {
  return (
    <div
      className="overflow-hidden rounded-lg border border-line bg-paper"
      aria-label="Loading donation requests"
    >
      <div className="flex items-center justify-between border-b border-line p-4">
        <Skeleton className="h-4 w-44" />
        <Skeleton className="h-8 w-36" />
      </div>
      <div className="divide-y divide-line">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-wrap items-center justify-between gap-4 px-4 py-4"
          >
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-5 w-10" />
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-7 w-40" />
          </div>
        ))}
      </div>
    </div>
  );
}
