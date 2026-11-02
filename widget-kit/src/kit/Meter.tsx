import type { Tone } from '../vocabulary'
import { cn } from './cn'

const fill: Record<Tone, string> = {
  neutral: 'bg-home-ink',
  positive: 'bg-home-green',
  attention: 'bg-warning',
  problem: 'bg-error'
}

/** A thin progress bar from 0 to 100. */
export function Meter({ value, tone = 'neutral', label }: { value: number; tone?: Tone; label?: string }): React.JSX.Element {
  const pct = Math.max(0, Math.min(100, Math.round(value)))
  return (
    <div role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={label} className="h-1 w-full overflow-hidden rounded-full bg-white/10">
      <div className={cn('h-full rounded-full', fill[tone])} style={{ width: `${pct}%` }} />
    </div>
  )
}
