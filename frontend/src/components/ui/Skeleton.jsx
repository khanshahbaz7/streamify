export const Skeleton = ({ className }) => (
  <div
    aria-hidden="true"
    className={`animate-pulse rounded-md bg-surface-secondary ${className ?? ""}`}
  />
);

export const CardSkeleton = () => (
  <div className="surface-card space-y-3 p-4">
    <div className="flex items-center gap-3">
      <Skeleton className="size-10 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-3 w-2/5" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
    <Skeleton className="h-3 w-4/5" />
    <Skeleton className="h-3 w-3/5" />
  </div>
);

export default Skeleton;
