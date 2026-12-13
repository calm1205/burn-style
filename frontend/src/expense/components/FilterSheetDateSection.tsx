import { resolveActivePeriodPreset, SCOPE_OPTIONS, type FilterScope } from "../libs/expenseFilter"

import * as controls from "../../common/styles/controls.css"
import * as styles from "./FilterSheetDateSection.css"

interface FilterSheetDateSectionProps {
  scope: FilterScope
  start: string | null
  end: string | null
  onPeriodPreset: (scope: FilterScope) => void
  onStartChange: (v: string | null) => void
  onEndChange: (v: string | null) => void
}

const inputClass = controls.field

export const FilterSheetDateSection = ({
  scope,
  start,
  end,
  onPeriodPreset,
  onStartChange,
  onEndChange,
}: FilterSheetDateSectionProps) => {
  const activePreset = resolveActivePeriodPreset({ scope, dateStart: start, dateEnd: end })

  return (
    <section>
      <div className={controls.headingRow}>
        <h3 className={controls.heading}>Date range</h3>
        {(start || end) && (
          <button
            type="button"
            onClick={() => {
              onStartChange(null)
              onEndChange(null)
            }}
            className={controls.clear}
          >
            clear
          </button>
        )}
      </div>
      <div className={styles.presets}>
        {SCOPE_OPTIONS.map((s) => {
          const on = activePreset === s.scope
          return (
            <button
              key={s.scope}
              type="button"
              onClick={() => onPeriodPreset(s.scope)}
              className={`${controls.pill} ${on ? controls.pillOn : controls.pillOff}`}
            >
              {s.label}
            </button>
          )
        })}
      </div>
      <div className={styles.range}>
        <input
          type="date"
          value={start ?? ""}
          max={end ?? undefined}
          onChange={(e) => onStartChange(e.target.value || null)}
          className={inputClass}
        />
        <span className={styles.dash}>—</span>
        <input
          type="date"
          value={end ?? ""}
          min={start ?? undefined}
          onChange={(e) => onEndChange(e.target.value || null)}
          className={inputClass}
        />
      </div>
    </section>
  )
}
