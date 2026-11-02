import type { ReactNode } from 'react'

export interface WidgetHeaderProps {
  title: string
  icon?: ReactNode
  trailing?: ReactNode
}

/** Title on the left, optional count or action on the right. */
export function WidgetHeader({ title, icon, trailing }: WidgetHeaderProps): React.JSX.Element {
  return (
    <div className="flex items-center gap-2">
      {icon && <span className="flex h-4 w-4 items-center justify-center text-home-muted">{icon}</span>}
      <span className="text-xs font-medium text-home-secondary">{title}</span>
      {trailing != null && <span className="ml-auto text-xs text-home-muted">{trailing}</span>}
    </div>
  )
}
