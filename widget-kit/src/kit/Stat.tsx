import type { Tone } from '../vocabulary'
import { toneText } from './Chip'
import { cn } from './cn'

/** One big number with a short label under it. */
export function Stat({ value, label, tone = 'neutral' }: { value: string | number; label: string; tone?: Tone }): React.JSX.Element {
  return (
    <div className="flex flex-col">
      <span className={cn('font-serif text-3xl leading-none', tone === 'neutral' ? 'text-home-ink' : toneText[tone])}>
        {value}
      </span>
      <span className="mt-1 text-xs text-home-muted">{label}</span>
    </div>
  )
}
