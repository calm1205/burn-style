import { FREQUENCY_OPTIONS } from "../libs/recurringFrequency"

import * as styles from "./RecurringFrequencyPicker.css"

interface RecurringFrequencyPickerProps {
  selectedKey: string
  onChange: (key: string) => void
}

export const RecurringFrequencyPicker = ({
  selectedKey,
  onChange,
}: RecurringFrequencyPickerProps) => (
  <div className={styles.section}>
    <div className={styles.label}>Recurring interval</div>
    <div className={styles.wrap}>
      {FREQUENCY_OPTIONS.map((f) => {
        const active = selectedKey === f.key
        return (
          <button
            key={f.key}
            type="button"
            onClick={() => onChange(f.key)}
            className={active ? styles.chip.on : styles.chip.off}
          >
            {f.label}
          </button>
        )
      })}
    </div>
  </div>
)
