import type { Meta, StoryObj } from '@storybook/react-vite'
import { AllWidgets } from './AllWidgets'

export default { title: 'Overview/All widgets', parameters: { layout: 'fullscreen' } } satisfies Meta

export const EveryState: StoryObj = { name: 'Every state', render: () => <AllWidgets /> }
