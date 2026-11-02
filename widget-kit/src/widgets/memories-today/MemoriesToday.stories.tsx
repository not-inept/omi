import type { Meta } from '@storybook/react-vite'
import { memoriesToday } from './MemoriesToday'
import { widgetParameters, widgetStory } from '../../preview/widgetStory'

export default {
  title: 'Widgets/Memories today',
  tags: ['autodocs'],
  parameters: widgetParameters(memoriesToday)
} satisfies Meta
export const Ready = widgetStory(memoriesToday, 'ready')
export const Loading = widgetStory(memoriesToday, 'loading')
export const Empty = widgetStory(memoriesToday, 'empty')
export const ErrorState = widgetStory(memoriesToday, 'error')
