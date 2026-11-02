import type { ReactNode } from 'react'

export interface ItemRowProps {
  icon?: ReactNode
  text: string
  trailing?: ReactNode
}

/** One line in a list: icon, text, optional trailing chip. */
export function ItemRow({ icon, text, trailing }: ItemRowProps): React.JSX.Element {
  return (
    <div className="flex min-w-0 items-center gap-2">
      {icon && <span className="flex h-4 w-4 shrink-0 items-center justify-center text-home-muted">{icon}</span>}
      <span className="min-w-0 flex-1 truncate text-home-ink">{text}</span>
      {trailing}
    </div>
  )
}
