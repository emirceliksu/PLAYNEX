import {
  Skeleton,
  SkeletonCover,
  SkeletonGameCard,
  SkeletonListRow,
  SkeletonText,
} from '@playnex/ui';

// Mirrors the home page rhythm: featured block, shelf, grid, dense list.
export default function HomeLoading() {
  return (
    <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_18.5rem] xl:gap-8" aria-busy>
      <div className="flex flex-col gap-10 md:gap-12">
        <div className="grid gap-6 rounded-2xl border border-border-subtle bg-surface-raised p-4 shadow-raised md:grid-cols-[3fr_2fr] md:p-6">
          <SkeletonCover />
          <div className="flex flex-col justify-center gap-4">
            <Skeleton className="h-5 w-24 rounded-full" />
            <Skeleton className="h-9 w-3/4" />
            <SkeletonText lines={3} />
            <Skeleton className="h-12 w-40 rounded-lg" />
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <Skeleton className="h-7 w-40" />
          <div className="flex gap-3.5 overflow-hidden">
            {Array.from({ length: 5 }, (_, index) => (
              <SkeletonGameCard key={index} className="w-44 shrink-0 md:w-48" />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <Skeleton className="h-8 w-32" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <SkeletonGameCard />
            <SkeletonGameCard />
            <SkeletonGameCard />
            <SkeletonGameCard />
            <SkeletonGameCard />
            <SkeletonGameCard />
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <Skeleton className="h-7 w-48" />
          <div className="rounded-2xl border border-border-subtle bg-surface-raised px-4 shadow-raised">
            {Array.from({ length: 6 }, (_, index) => (
              <SkeletonListRow key={index} />
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-6">
        <div className="rounded-2xl border border-border-subtle bg-surface-raised p-5 shadow-raised">
          <Skeleton className="mb-4 h-5 w-28" />
          <SkeletonListRow />
          <Skeleton className="mt-4 h-9 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}
