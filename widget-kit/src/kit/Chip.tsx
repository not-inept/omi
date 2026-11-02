import type { ReactNode } from 'react'
import type { Tone } from '../vocabulary'
import { cn } from './cn'

export const toneText: Record<Tone, string> = {
  neutral: 'text-home-secondary',
  positive: 'text-home-green',
  attention: 'text-warning',
  problem: 'text-error'
}

const toneChip: Record<Tone, string> = {
  neutral: 'border-white/10 bg-white/[0.04]',
  positive: 'border-home-green/30 bg-home-green/10',
  attention: 'border-warning/30 bg-warning/10',
  problem: 'border-error/30 bg-error/10'
}

/** A small rounded label. Takes a tone. */
export function Chip({ children, tone = 'neutral' }: { children: ReactNode; tone?: Tone }): React.JSX.Element {
  return (
    <span
      className={cn(
        'inline-flex h-5 shrink-0 items-center rounded-full border px-2 text-[11px] font-medium',
        toneChip[tone],
        toneText[tone]
      )}
    >
      {children}
    </span>
  )
}
