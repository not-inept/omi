import { goalsRow } from './GoalsRow'
import type { Meta } from '@storybook/react-vite'
import { widgetParameters, widgetStory } from '../../preview/widgetStory'

export default {
  title: 'Widgets/Goals',
  tags: ['autodocs'],
  parameters: widgetParameters(goalsRow)
} satisfies Meta
export const Ready = widgetStory(goalsRow, 'ready')
export const Loading = widgetStory(goalsRow, 'loading')
export const Empty = widgetStory(goalsRow, 'empty')
export const ErrorState = widgetStory(goalsRow, 'error')
