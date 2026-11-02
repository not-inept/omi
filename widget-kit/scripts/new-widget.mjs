// Make a new widget from the vocabulary.
//
//   npm run new-widget -- "Battery level" --size chip --slots bar,hub-home
//
// Writes src/widgets/<id>/<Name>.tsx and <Name>.stories.tsx, and adds the
// widget to src/widgets/index.ts. Sizes and slots must be words from
// src/vocabulary.ts.
import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { SIZES, SLOTS, SLOT_SIZES } from '../src/vocabulary.ts'

const root = resolve(import.meta.dirname, '..')

export function plan(name, { size = 'tile', slots, summary } = {}) {
  if (!name || !name.trim()) throw new Error('Give the widget a name, for example: npm run new-widget -- "Battery level"')
  if (!(size in SIZES)) throw new Error(`Unknown size "${size}". Sizes: ${Object.keys(SIZES).join(', ')}`)
  const slotList = slots
    ? slots.split(',').map((s) => s.trim()).filter(Boolean)
    : Object.keys(SLOTS).filter((s) => SLOT_SIZES[s].includes(size)).slice(0, 1)
  for (const s of slotList) {
    if (!(s in SLOTS)) throw new Error(`Unknown slot "${s}". Slots: ${Object.keys(SLOTS).join(', ')}`)
    if (!SLOT_SIZES[s].includes(size)) throw new Error(`Slot "${s}" does not take size "${size}". It takes: ${SLOT_SIZES[s].join(', ')}`)
  }
  const words = name.trim().split(/[^A-Za-z0-9]+/).filter(Boolean)
  const id = words.map((w) => w.toLowerCase()).join('-')
  const Pascal = words.map((w) => w[0].toUpperCase() + w.slice(1)).join('')
  const camel = Pascal[0].toLowerCase() + Pascal.slice(1)
  if (/^[0-9]/.test(Pascal)) throw new Error('The name has to start with a letter.')
  const title = name.trim()
  return { id, Pascal, camel, title, size, slots: slotList, summary: summary ?? `TODO: one sentence on what ${title} tells you.` }
}

function viewFile(p) {
  return `import { defineWidget, type WidgetViewProps } from '../../defineWidget'
import { Placeholder, WidgetFrame, WidgetHeader, WidgetMessage } from '../../kit'

// TODO: describe the data this widget shows. The app loads it; the view only draws it.
export interface ${p.Pascal}Data {
  value: string
}

function ${p.Pascal}View(props: WidgetViewProps<${p.Pascal}Data>): React.JSX.Element {
  return (
    <WidgetFrame size="${p.size}" label=${JSON.stringify(p.title)}>
${p.size === 'chip' || p.size === 'row' ? '' : `      <WidgetHeader title=${JSON.stringify(p.title)} />\n`}      {props.state === 'loading' && <Placeholder />}
      {props.state === 'empty' && <WidgetMessage text="Nothing yet." />}
      {props.state === 'error' && (
        <WidgetMessage kind="error" text={props.message ?? 'Could not load.'} onRetry={props.onRetry} />
      )}
      {props.state === 'ready' && <span>{props.data.value}</span>}
    </WidgetFrame>
  )
}

export const ${p.camel} = defineWidget<${p.Pascal}Data>({
  id: '${p.id}',
  name: ${JSON.stringify(p.title)},
  summary: ${JSON.stringify(p.summary)},
  size: '${p.size}',
  slots: ${JSON.stringify(p.slots).replaceAll('"', "'").replaceAll(',', ', ')},
  View: ${p.Pascal}View,
  // Sample data for the preview and snapshots only.
  sample: { value: 'Sample' }
})
`
}

function storiesFile(p) {
  return `import type { Meta } from '@storybook/react-vite'
import { ${p.camel} } from './${p.Pascal}'
import { widgetParameters, widgetStory } from '../../preview/widgetStory'

export default {
  title: ${JSON.stringify(`Widgets/${p.title}`).replaceAll('"', "'")},
  tags: ['autodocs'],
  parameters: widgetParameters(${p.camel})
} satisfies Meta
export const Ready = widgetStory(${p.camel}, 'ready')
export const Loading = widgetStory(${p.camel}, 'loading')
export const Empty = widgetStory(${p.camel}, 'empty')
export const ErrorState = widgetStory(${p.camel}, 'error')
`
}

export function addToIndex(src, p) {
  if (src.includes(`'./${p.id}/${p.Pascal}'`)) throw new Error(`${p.id} is already in src/widgets/index.ts`)
  return src
    .replace('// new-widget: imports', `import { ${p.camel} } from './${p.id}/${p.Pascal}'\n// new-widget: imports`)
    .replace('  // new-widget: entries', `  ${p.camel},\n  // new-widget: entries`)
}

export async function generate(name, opts, dir = root) {
  const p = plan(name, opts)
  const folder = join(dir, 'src/widgets', p.id)
  if (existsSync(folder)) throw new Error(`src/widgets/${p.id} already exists.`)
  const indexPath = join(dir, 'src/widgets/index.ts')
  const index = addToIndex(await readFile(indexPath, 'utf8'), p)
  await mkdir(folder, { recursive: true })
  await writeFile(join(folder, `${p.Pascal}.tsx`), viewFile(p))
  await writeFile(join(folder, `${p.Pascal}.stories.tsx`), storiesFile(p))
  await writeFile(indexPath, index)
  return p
}

if (process.argv[1] === import.meta.filename) {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { size: { type: 'string' }, slots: { type: 'string' }, summary: { type: 'string' } }
  })
  try {
    const p = await generate(positionals.join(' '), values)
    console.log(`Made ${p.title} (${p.size}, ${p.slots.join(', ')}):`)
    console.log(`  src/widgets/${p.id}/${p.Pascal}.tsx`)
    console.log(`  src/widgets/${p.id}/${p.Pascal}.stories.tsx`)
    console.log('Next: fill in the data type, the sample and the ready view, then run npm run storybook.')
  } catch (e) {
    console.error(e.message)
    process.exit(1)
  }
}
