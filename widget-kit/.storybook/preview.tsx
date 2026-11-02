import type { Preview } from '@storybook/react-vite'
import { themes } from 'storybook/theming'
import '@fontsource-variable/inter/opsz.css'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/newsreader/opsz.css'
import './preview.css'

const preview: Preview = {
  parameters: {
    layout: 'fullscreen',
    backgrounds: { disable: true },
    docs: { theme: themes.dark },
    options: { storySort: { order: ['Overview', ['Vocabulary', 'All widgets'], 'Kit', 'Widgets'] } }
  }
}
export default preview
