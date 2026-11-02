import { BatteryMedium, BluetoothOff } from 'lucide-react'
import { defineWidget, type WidgetViewProps } from '../../defineWidget'
import { WidgetFrame } from '../../kit'
import { toneText } from '../../kit/Chip'
import type { Tone } from '../../vocabulary'

export interface DeviceBatteryData {
  deviceName: string
  percent: number
}

function toneFor(percent: number): Tone {
  if (percent <= 10) return 'problem'
  if (percent <= 25) return 'attention'
  return 'neutral'
}

function DeviceBatteryView(props: WidgetViewProps<DeviceBatteryData>): React.JSX.Element {
  return (
    <WidgetFrame size="chip" label="Device battery">
      {props.state === 'loading' && <span className="text-home-muted">Device…</span>}
      {props.state === 'empty' && (
        <>
          <BluetoothOff size={12} className="text-home-muted" />
          <span className="text-home-muted">No device</span>
        </>
      )}
      {props.state === 'error' && <span className="text-error/90">Device error</span>}
      {props.state === 'ready' && (
        <>
          <BatteryMedium size={12} className={toneText[toneFor(props.data.percent)]} />
          <span>{props.data.deviceName}</span>
          <span className={toneText[toneFor(props.data.percent)]}>{props.data.percent}%</span>
        </>
      )}
    </WidgetFrame>
  )
}

export const deviceBattery = defineWidget<DeviceBatteryData>({
  id: 'device-battery',
  name: 'Device battery',
  summary: 'Which Omi device is connected and how much charge it has.',
  size: 'chip',
  slots: ['bar', 'hub-home'],
  View: DeviceBatteryView,
  sample: { deviceName: 'Omi', percent: 64 }
})
