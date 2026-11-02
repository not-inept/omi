import { cn } from './cn'

export interface WidgetMessageProps {
  text: string
  kind?: 'empty' | 'error'
  onRetry?: () => void
}

/** The text shown for the empty and error states. */
export function WidgetMessage({ text, kind = 'empty', onRetry }: WidgetMessageProps): React.JSX.Element {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-2">
      <span className={cn('min-w-0 flex-1 truncate', kind === 'error' ? 'text-error/90' : 'text-home-muted')}>{text}</span>
      {onRetry && (
        <span
          role="button"
          tabIndex={0}
          onClick={(e) => {
            e.stopPropagation()
            onRetry()
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              e.stopPropagation()
              onRetry()
            }
          }}
          className="shrink-0 cursor-pointer text-xs text-home-secondary underline-offset-2 hover:underline"
        >
          Retry
        </span>
      )}
    </div>
  )
}
