import { ListChecks, Circle } from 'lucide-react'
import { defineWidget, type WidgetViewProps } from '../../defineWidget'
import { Chip, ItemRow, Placeholder, WidgetFrame, WidgetHeader, WidgetMessage } from '../../kit'

export interface NextTasksData {
  openCount: number
  tasks: { id: string; title: string; due?: 'Overdue' | 'Today' | 'Tomorrow' | string }[]
}

function NextTasksView(props: WidgetViewProps<NextTasksData>): React.JSX.Element {
  const count = props.state === 'ready' ? props.data.openCount : undefined
  return (
    <WidgetFrame size="tile" label="Tasks">
      <WidgetHeader title="Tasks" icon={<ListChecks size={14} />} trailing={count} />
      {props.state === 'loading' && <Placeholder lines={3} />}
      {props.state === 'empty' && <WidgetMessage text="No open tasks." />}
      {props.state === 'error' && (
        <WidgetMessage kind="error" text={props.message ?? 'Could not load tasks.'} onRetry={props.onRetry} />
      )}
      {props.state === 'ready' && (
        <div className="flex flex-col gap-2">
          {props.data.tasks.slice(0, 3).map((t) => (
            <ItemRow
              key={t.id}
              icon={<Circle size={12} />}
              text={t.title}
              trailing={t.due ? <Chip tone={t.due === 'Overdue' ? 'problem' : 'neutral'}>{t.due}</Chip> : undefined}
            />
          ))}
        </div>
      )}
    </WidgetFrame>
  )
}

export const nextTasks = defineWidget<NextTasksData>({
  id: 'next-tasks',
  name: 'Tasks',
  summary: 'Your next few open tasks, soonest due first.',
  size: 'tile',
  slots: ['home-grid', 'sidebar'],
  View: NextTasksView,
  sample: {
    openCount: 7,
    tasks: [
      { id: '1', title: 'Reply to the design review', due: 'Overdue' },
      { id: '2', title: 'Charge the pendant', due: 'Today' },
      { id: '3', title: 'Book a dentist visit' }
    ]
  }
})
