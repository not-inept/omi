import { widgets } from '../widgets'
import { ALL_STATES } from '../defineWidget'
import { propsFor } from './widgetStory'

/** Every widget in every state on one page. */
export function AllWidgets(): React.JSX.Element {
  return (
    <div className="flex flex-col gap-8 bg-home-paper p-6 text-home-ink">
      {widgets.map((def) => (
        <section key={def.id} className="flex flex-col gap-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-home-muted">
            {def.name} · {def.size}
          </h2>
          <div className="flex flex-wrap items-start gap-4">
            {ALL_STATES.map((state) => (
              <div key={state} className="flex flex-col gap-1">
                <span className="text-[11px] text-home-faint">{state}</span>
                <div className={def.size === 'row' ? 'w-[560px]' : undefined}>
                  <def.View {...propsFor(def, state)} />
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
