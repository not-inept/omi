import type { Meta, StoryObj } from '@storybook/react-vite'
import { Circle, ListChecks } from 'lucide-react'
import { Chip, ItemRow, Meter, Placeholder, Stat, WidgetFrame, WidgetHeader, WidgetMessage } from '.'
import { SIZES, TONES, type Tone, type WidgetSize } from '../vocabulary'

export default { title: 'Kit/Parts', parameters: { layout: 'fullscreen' } } satisfies Meta

const tones = Object.keys(TONES) as Tone[]
const sizes = Object.keys(SIZES) as WidgetSize[]

function Stage({ children }: { children: React.ReactNode }): React.JSX.Element {
  return <div className="flex flex-wrap items-start gap-4 bg-home-paper p-6 text-home-ink">{children}</div>
}

export const Frames: StoryObj = {
  name: 'WidgetFrame',
  render: () => (
    <Stage>
      {sizes.map((size) => (
        <WidgetFrame key={size} size={size} className={size === 'row' ? 'w-[480px]' : undefined}>
          <span className="text-home-muted">{size}</span>
        </WidgetFrame>
      ))}
    </Stage>
  )
}

export const Header: StoryObj = {
  name: 'WidgetHeader',
  render: () => (
    <Stage>
      <WidgetFrame size="tile">
        <WidgetHeader title="Tasks" icon={<ListChecks size={14} />} trailing={7} />
      </WidgetFrame>
    </Stage>
  )
}

export const Chips: StoryObj = {
  name: 'Chip',
  render: () => (
    <Stage>
      {tones.map((tone) => (
        <Chip key={tone} tone={tone}>
          {tone}
        </Chip>
      ))}
    </Stage>
  )
}

export const Stats: StoryObj = {
  name: 'Stat',
  render: () => (
    <Stage>
      {tones.map((tone, i) => (
        <WidgetFrame key={tone} size="tile">
          <Stat value={[12, 3, 48, 2][i]} label={tone} tone={tone} />
        </WidgetFrame>
      ))}
    </Stage>
  )
}

export const Rows: StoryObj = {
  name: 'ItemRow',
  render: () => (
    <Stage>
      <WidgetFrame size="panel">
        <ItemRow icon={<Circle size={12} />} text="A short item" />
        <ItemRow icon={<Circle size={12} />} text="An item with a chip" trailing={<Chip>Today</Chip>} />
        <ItemRow icon={<Circle size={12} />} text="A much longer item that runs out of room and gets cut off" trailing={<Chip tone="problem">Overdue</Chip>} />
      </WidgetFrame>
    </Stage>
  )
}

export const Meters: StoryObj = {
  name: 'Meter',
  render: () => (
    <Stage>
      <WidgetFrame size="panel">
        {tones.map((tone, i) => (
          <Meter key={tone} value={[40, 100, 70, 15][i]} tone={tone} label={tone} />
        ))}
      </WidgetFrame>
    </Stage>
  )
}

export const Messages: StoryObj = {
  name: 'WidgetMessage and Placeholder',
  render: () => (
    <Stage>
      <WidgetFrame size="tile">
        <WidgetMessage text="Nothing here yet." />
      </WidgetFrame>
      <WidgetFrame size="tile">
        <WidgetMessage kind="error" text="Could not load." onRetry={() => undefined} />
      </WidgetFrame>
      <WidgetFrame size="tile">
        <Placeholder lines={3} />
      </WidgetFrame>
    </Stage>
  )
}
