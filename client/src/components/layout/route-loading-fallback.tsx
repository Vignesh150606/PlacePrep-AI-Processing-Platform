import { Skeleton } from "@/components/ui/skeleton";

export function RouteLoadingFallback() {
  return (
    <div className="flex flex-col gap-5" aria-busy="true" aria-label="Loading page" role="status">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-3 w-28 rounded-md" />
        <Skeleton className="h-8 w-52 rounded-md" />
        <Skeleton className="h-4 w-full max-w-xl rounded-md" />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-28 w-full rounded-[0.75rem]" />
        <Skeleton className="h-28 w-full rounded-[0.75rem]" />
        <Skeleton className="h-28 w-full rounded-[0.75rem]" />
      </div>
      <Skeleton className="h-64 w-full rounded-[0.75rem]" />
    </div>
  );
}
