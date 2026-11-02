import { cn } from './cn'

/** Grey shapes shown while loading. Static (no shimmer) so snapshots are stable. */
export function Placeholder({ lines = 1, className }: { lines?: number; className?: string }): React.JSX.Element {
  return (
    <div aria-busy="true" aria-label="Loading" className={cn('flex w-full flex-col gap-2', className)}>
      {Array.from({ length: lines }, (_, i) => (
        <div key={i} className="h-3 rounded-full bg-white/[0.07]" style={{ width: `${90 - i * 18}%` }} />
      ))}
    </div>
  )
}
