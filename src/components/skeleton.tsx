type SkeletonProps = React.HTMLAttributes<HTMLDivElement>;

/**
 * Reusable animated placeholder container for loading states.
 */
export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse rounded-md bg-neutral-200 dark:bg-neutral-800 ${className ?? ""}`}
      {...props}
    />
  );
}
