import { Skeleton, SkeletonCover, SkeletonGameCard, SkeletonText } from '@playnex/ui';

export default function GamesLoading() {
  return (
    <div className="flex flex-col gap-8" aria-busy>
      <div className="flex flex-col gap-2">
        <Skeleton className="h-10 w-40" />
        <Skeleton className="h-4 w-56" />
      </div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Skeleton className="h-10 w-full rounded-[10px] lg:max-w-xs" />
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-10 w-32 rounded-[10px]" />
          <Skeleton className="h-10 w-32 rounded-[10px]" />
          <Skeleton className="h-10 w-32 rounded-[10px]" />
          <Skeleton className="h-10 w-32 rounded-[10px]" />
        </div>
      </div>
      <div className="flex items-baseline justify-between gap-4">
        <Skeleton className="h-7 w-36" />
        <Skeleton className="h-4 w-16" />
      </div>
      <div className="grid gap-6 rounded-2xl border border-border-subtle bg-surface-raised p-4 shadow-raised md:grid-cols-[3fr_2fr] md:p-6">
        <SkeletonCover />
        <div className="flex flex-col justify-center gap-4">
          <Skeleton className="h-5 w-24 rounded-full" />
          <Skeleton className="h-9 w-3/4" />
          <SkeletonText lines={3} />
          <Skeleton className="h-12 w-40 rounded-lg" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <SkeletonGameCard key={index} />
        ))}
      </div>
    </div>
  );
}
