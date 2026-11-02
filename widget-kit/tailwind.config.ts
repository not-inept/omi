import type { Config } from 'tailwindcss'
// The desktop app's tokens are the source of truth; the kit only adds its own paths.
import appConfig from '../desktop/windows/tailwind.config'

export default {
  presets: [appConfig],
  content: ['./src/**/*.{ts,tsx,mdx}', './.storybook/**/*.{ts,tsx}']
} satisfies Config
