export default function SkeletonCard({ variant = "book" }: { variant?: "book" | "author" | "review" }) {
  if (variant === "author") {
    return (
      <div className="animate-pulse">
        <div className="bg-card rounded-lg p-6">
          <div className="flex flex-col items-center space-y-4">
            <div className="w-24 h-24 bg-muted rounded-full" />
            <div className="space-y-2 text-center">
              <div className="h-4 bg-muted rounded w-32" />
              <div className="h-3 bg-muted rounded w-24" />
            </div>
            <div className="space-y-2 w-full">
              <div className="h-3 bg-muted rounded" />
              <div className="h-3 bg-muted rounded w-3/4" />
            </div>
            <div className="flex gap-2">
              <div className="h-6 bg-muted rounded w-16" />
              <div className="h-6 bg-muted rounded w-20" />
            </div>
            <div className="h-8 bg-muted rounded w-full" />
          </div>
        </div>
      </div>
    )
  }

  if (variant === "review") {
    return (
      <div className="animate-pulse">
        <div className="bg-card rounded-lg p-6">
          <div className="space-y-4">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <div className="h-5 bg-muted rounded w-48" />
                <div className="h-3 bg-muted rounded w-32" />
              </div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-4 h-4 bg-muted rounded" />
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-3 bg-muted rounded" />
              <div className="h-3 bg-muted rounded" />
              <div className="h-3 bg-muted rounded w-2/3" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Default book variant
  return (
    <div className="animate-pulse">
      <div className="bg-card rounded-lg overflow-hidden">
        <div className="aspect-[3/4] bg-muted" />
        <div className="p-4 space-y-3">
          <div className="h-4 bg-muted rounded w-3/4" />
          <div className="h-3 bg-muted rounded w-1/2" />
          <div className="h-3 bg-muted rounded w-1/4" />
          <div className="flex justify-between items-center">
            <div className="h-4 bg-muted rounded w-12" />
            <div className="h-6 bg-muted rounded w-16" />
          </div>
        </div>
      </div>
    </div>
  )
}
