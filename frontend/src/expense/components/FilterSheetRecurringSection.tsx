import type { RecurringMode } from "../libs/expenseFilter"

import * as controls from "../../common/styles/controls.css"

interface FilterSheetRecurringSectionProps {
  mode: RecurringMode
  onChange: (mode: RecurringMode) => void
}

const OPTIONS: { mode: RecurringMode; label: string }[] = [
  { mode: "all", label: "All" },
  { mode: "exclude", label: "Exclude" },
  { mode: "only", label: "Only" },
]

export const FilterSheetRecurringSection = ({
  mode,
  onChange,
}: FilterSheetRecurringSectionProps) => (
  <section>
    <div className={controls.headingRow}>
      <h3 className={controls.heading}>Recurring</h3>
      {mode !== "all" && (
        <button type="button" onClick={() => onChange("all")} className={controls.clear}>
          clear
        </button>
      )}
    </div>
    <div className={controls.wrap}>
      {OPTIONS.map((o) => {
        const on = mode === o.mode
        return (
          <button
            key={o.mode}
            type="button"
            onClick={() => onChange(o.mode)}
            className={`${controls.pill} ${on ? controls.pillOn : controls.pillOff}`}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  </section>
)
