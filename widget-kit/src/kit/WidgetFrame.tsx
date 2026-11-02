import type { ReactNode } from 'react'
import type { WidgetSize } from '../vocabulary'
import { cn } from './cn'

const sizeClasses: Record<WidgetSize, string> = {
  chip: 'inline-flex h-8 items-center gap-2 rounded-full px-3 text-xs',
  row: 'flex h-11 w-full items-center gap-3 rounded-chip px-4 text-sm',
  tile: 'flex h-40 w-[280px] flex-col gap-3 rounded-section p-4 text-sm',
  panel: 'flex min-h-[320px] w-[320px] flex-col gap-3 rounded-card p-5 text-sm'
}

export interface WidgetFrameProps {
  size: WidgetSize
  children: ReactNode
  onClick?: () => void
  label?: string
  className?: string
}

/** The outer card. Sets size, padding and corner radius. */
export function WidgetFrame({ size, children, onClick, label, className }: WidgetFrameProps): React.JSX.Element {
  const Tag = onClick ? 'button' : 'div'
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      aria-label={label}
      onClick={onClick}
      data-widget-size={size}
      className={cn(
        'shrink-0 overflow-hidden border border-home-hairline bg-home-tile text-left text-home-ink',
        sizeClasses[size],
        onClick && 'cursor-pointer transition-colors duration-150 hover:bg-home-tileHover focus-visible:outline focus-visible:outline-1 focus-visible:outline-white/40',
        className
      )}
    >
      {children}
    </Tag>
  )
}
