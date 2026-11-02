import type { ComponentType } from 'react'
import { SLOT_SIZES, type WidgetSize, type WidgetSlot, type WidgetState } from './vocabulary'

// Every widget's view receives its state plus its own data. Data loading lives
// in the app (hooks, caches, API calls); the view only draws what it is given.
// That keeps every state previewable with plain props.
export type WidgetViewProps<D> =
  | { state: 'loading' }
  | { state: 'empty' }
  | { state: 'error'; message?: string; onRetry?: () => void }
  | { state: 'ready'; data: D }

export interface WidgetDefinition<D = unknown> {
  /** kebab-case, unique. */
  id: string
  /** Shown as the widget title. Plain words. */
  name: string
  /** One sentence: what it tells you. */
  summary: string
  size: WidgetSize
  slots: WidgetSlot[]
  View: ComponentType<WidgetViewProps<D>>
  /** Sample data for the preview and snapshot tests. Never shown to users. */
  sample: D
}

export function defineWidget<D>(def: WidgetDefinition<D>): WidgetDefinition<D> {
  for (const slot of def.slots) {
    if (!SLOT_SIZES[slot].includes(def.size)) {
      throw new Error(`${def.id}: slot "${slot}" does not take size "${def.size}"`)
    }
  }
  return def
}

export const ALL_STATES: WidgetState[] = ['loading', 'empty', 'ready', 'error']
