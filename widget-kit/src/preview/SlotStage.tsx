import type { ReactNode } from 'react'
import type { WidgetSlot } from '../vocabulary'

const stage: Record<WidgetSlot, string> = {
  'hub-home': 'w-[640px] flex flex-col items-center gap-3',
  'home-grid': 'flex flex-wrap gap-3',
  sidebar: 'w-[340px] flex flex-col gap-3',
  bar: 'flex items-center gap-2 rounded-full bg-[var(--glass-bg)] p-2 w-fit'
}

/** Draws a widget roughly where it lives in the app, on the home background. */
export function SlotStage({ slot, children }: { slot: WidgetSlot; children: ReactNode }): React.JSX.Element {
  return (
    <div data-slot={slot} className="bg-home-paper p-6">
      <div className={stage[slot]}>{children}</div>
    </div>
  )
}
