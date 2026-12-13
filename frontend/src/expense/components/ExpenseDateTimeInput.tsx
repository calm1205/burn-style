import * as styles from "./ExpenseDateTimeInput.css"

interface ExpenseDateTimeInputProps {
  value: string
  onChange: (v: string) => void
}

export const ExpenseDateTimeInput = ({ value, onChange }: ExpenseDateTimeInputProps) => (
  <input
    type="datetime-local"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    onClick={(e) => e.currentTarget.showPicker?.()}
    required
    className={styles.input}
  />
)
