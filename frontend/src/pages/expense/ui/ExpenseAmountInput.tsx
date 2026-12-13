import type { RefObject } from "react"

import * as styles from "./ExpenseAmountInput.css"

interface ExpenseAmountInputProps {
  value: string
  onChange: (v: string) => void
  inputRef?: RefObject<HTMLInputElement | null>
}

export const ExpenseAmountInput = ({ value, onChange, inputRef }: ExpenseAmountInputProps) => {
  const handle = (raw: string) => {
    const digits = raw.replace(/[^0-9]/g, "")
    onChange(digits ? Number(digits).toLocaleString() : "")
  }

  return (
    <div className={styles.row}>
      <span className={styles.yen}>¥</span>
      <input
        ref={inputRef}
        data-expense-amount
        type="text"
        inputMode="numeric"
        value={value}
        onChange={(e) => handle(e.target.value)}
        required
        placeholder="0"
        size={1}
        className={styles.input}
      />
    </div>
  )
}
