import { type Ref } from "react"

import * as styles from "./ExpenseNameInput.css"

interface ExpenseNameInputProps {
  value: string
  onChange: (v: string) => void
  inputRef?: Ref<HTMLInputElement>
}

export const ExpenseNameInput = ({ value, onChange, inputRef }: ExpenseNameInputProps) => (
  <div className={styles.wrap}>
    <input
      ref={inputRef}
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required
      maxLength={100}
      placeholder="title"
      className={styles.input}
    />
    <div className={styles.rule} />
  </div>
)
