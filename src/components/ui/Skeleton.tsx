interface SkeletonProps {
  className?: string;
  width?: string;
  height?: string;
}

export function Skeleton({ className = '', width, height = '1rem' }: SkeletonProps) {
  return (
    <div
      className={`skeleton ${className}`}
      style={{ width, height }}
      role="status"
      aria-label="Loading..."
    />
  );
}

export function SkeletonMetricTile() {
  return (
    <div className="glass-panel p-6 space-y-3">
      <Skeleton height="12px" width="60%" />
      <Skeleton height="36px" width="40%" />
      <Skeleton height="16px" width="50%" />
    </div>
  );
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <Skeleton key={i} height="48px" width="100%" />
      ))}
    </div>
  );
}
