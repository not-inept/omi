import type { Meta, StoryObj } from '@storybook/react-vite'
import type { WidgetDefinition, WidgetViewProps } from '../defineWidget'
import { STATES, SLOTS, SIZES, type WidgetSlot, type WidgetState } from '../vocabulary'
import { SlotStage } from './SlotStage'

export function propsFor<D>(def: WidgetDefinition<D>, state: WidgetState): WidgetViewProps<D> {
  switch (state) {
    case 'ready':
      return { state, data: def.sample }
    case 'error':
      return { state, onRetry: () => undefined }
    default:
      return { state }
  }
}

// Parameters for a widget's meta. The docs page shows the summary, size and
// slots in vocabulary words. (Storybook needs the title itself written out as a
// plain string in each stories file.)
export function widgetParameters<D>(def: WidgetDefinition<D>): Meta['parameters'] {
  const slots = def.slots.map((s) => `\`${s}\` (${SLOTS[s]})`).join(', ')
  return {
    widgetId: def.id,
    docs: {
      description: {
        component: `${def.summary}\n\n**Size:** \`${def.size}\`: ${SIZES[def.size]}\n\n**Slots:** ${slots}`
      }
    }
  }
}

// One story per state.
export function widgetStory<D>(def: WidgetDefinition<D>, state: WidgetState, slot: WidgetSlot = def.slots[0]): StoryObj {
  return {
    name: state[0].toUpperCase() + state.slice(1),
    parameters: { docs: { description: { story: STATES[state] } } },
    render: () => (
      <SlotStage slot={slot}>
        <def.View {...propsFor(def, state)} />
      </SlotStage>
    )
  }
}
