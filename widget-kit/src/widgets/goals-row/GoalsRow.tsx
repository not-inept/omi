import { Target } from 'lucide-react'
import { defineWidget, type WidgetViewProps } from '../../defineWidget'
import { Meter, Placeholder, WidgetFrame, WidgetMessage } from '../../kit'

export interface GoalsRowData {
  goals: { id: string; title: string; progress: number }[]
}

function GoalsRowView(props: WidgetViewProps<GoalsRowData>): React.JSX.Element {
  return (
    <WidgetFrame size="row" label="Goals">
      <Target size={14} className="shrink-0 text-home-muted" />
      {props.state === 'loading' && <Placeholder className="max-w-[240px]" />}
      {props.state === 'empty' && <WidgetMessage text="No active goals." />}
      {props.state === 'error' && (
        <WidgetMessage kind="error" text={props.message ?? 'Could not load goals.'} onRetry={props.onRetry} />
      )}
      {props.state === 'ready' && (
        <div className="flex min-w-0 flex-1 items-center gap-4">
          {props.data.goals.slice(0, 4).map((g) => (
            <div key={g.id} className="flex w-32 min-w-0 flex-col gap-1">
              <span className="truncate text-xs text-home-ink">{g.title}</span>
              <Meter value={g.progress} tone={g.progress >= 100 ? 'positive' : 'neutral'} label={g.title} />
            </div>
          ))}
        </div>
      )}
    </WidgetFrame>
  )
}

export const goalsRow = defineWidget<GoalsRowData>({
  id: 'goals-row',
  name: 'Goals',
  summary: 'Active goals with progress, in one line.',
  size: 'row',
  slots: ['hub-home', 'sidebar'],
  View: GoalsRowView,
  sample: {
    goals: [
      { id: 'a', title: 'Finish the side project', progress: 60 },
      { id: 'b', title: 'Walk daily', progress: 100 },
      { id: 'c', title: 'Read 4 books', progress: 25 }
    ]
  }
})
