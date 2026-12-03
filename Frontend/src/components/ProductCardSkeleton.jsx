export default function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-[1.2rem] border border-border bg-surface" aria-hidden="true">
      <div className="skeleton aspect-square" />
      <div className="grid gap-3 p-4">
        <div className="skeleton h-3 w-4/5 rounded" />
        <div className="skeleton h-3 w-1/2 rounded" />
        <div className="skeleton mt-1 h-4 w-2/5 rounded" />
      </div>
    </div>
  )
}
