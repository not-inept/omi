// Every widget, in one list. `npm run new-widget` adds to it.
import type { WidgetDefinition } from '../defineWidget'
import { nextTasks } from './next-tasks/NextTasks'
import { goalsRow } from './goals-row/GoalsRow'
import { deviceBattery } from './device-battery/DeviceBattery'
import { memoriesToday } from './memories-today/MemoriesToday'
// new-widget: imports

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const widgets: WidgetDefinition<any>[] = [
  nextTasks,
  goalsRow,
  deviceBattery,
  memoriesToday,
  // new-widget: entries
]
