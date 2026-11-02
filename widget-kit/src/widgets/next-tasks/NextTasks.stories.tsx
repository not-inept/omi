import { nextTasks } from './NextTasks'
import type { Meta } from '@storybook/react-vite'
import { widgetParameters, widgetStory } from '../../preview/widgetStory'

export default {
  title: 'Widgets/Tasks',
  tags: ['autodocs'],
  parameters: widgetParameters(nextTasks)
} satisfies Meta
export const Ready = widgetStory(nextTasks, 'ready')
export const Loading = widgetStory(nextTasks, 'loading')
export const Empty = widgetStory(nextTasks, 'empty')
export const ErrorState = widgetStory(nextTasks, 'error')
