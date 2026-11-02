import { Brain } from 'lucide-react'
import { defineWidget, type WidgetViewProps } from '../../defineWidget'
import { Placeholder, Stat, WidgetFrame, WidgetHeader, WidgetMessage } from '../../kit'

export interface MemoriesTodayData {
  count: number
  latest: string
}

function MemoriesTodayView(props: WidgetViewProps<MemoriesTodayData>): React.JSX.Element {
  return (
    <WidgetFrame size="tile" label="Memories today">
      <WidgetHeader title="Memories today" icon={<Brain size={14} />} />
      {props.state === 'loading' && <Placeholder lines={2} />}
      {props.state === 'empty' && <WidgetMessage text="No new memories today." />}
      {props.state === 'error' && (
        <WidgetMessage kind="error" text={props.message ?? 'Could not load memories.'} onRetry={props.onRetry} />
      )}
      {props.state === 'ready' && (
        <>
          <Stat value={props.data.count} label="new today" />
          <span className="line-clamp-2 text-xs text-home-secondary">{props.data.latest}</span>
        </>
      )}
    </WidgetFrame>
  )
}

export const memoriesToday = defineWidget<MemoriesTodayData>({
  id: 'memories-today',
  name: 'Memories today',
  summary: 'How many memories Omi saved today, and the latest one.',
  size: 'tile',
  slots: ['home-grid', 'sidebar'],
  View: MemoriesTodayView,
  // Sample data for the preview and snapshots only.
  sample: { count: 12, latest: 'Prefers morning walks before starting work.' }
})
