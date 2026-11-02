import { deviceBattery } from './DeviceBattery'
import type { Meta } from '@storybook/react-vite'
import { widgetParameters, widgetStory } from '../../preview/widgetStory'

export default {
  title: 'Widgets/Device battery',
  tags: ['autodocs'],
  parameters: widgetParameters(deviceBattery)
} satisfies Meta
export const Ready = widgetStory(deviceBattery, 'ready')
export const Loading = widgetStory(deviceBattery, 'loading')
export const Empty = widgetStory(deviceBattery, 'empty')
export const ErrorState = widgetStory(deviceBattery, 'error')
