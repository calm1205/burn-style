import { ChevronLeftIcon, ChevronRightIcon } from "../../common/icons"
import { formatMonthKey, parseMonthKey, shiftMonthKey } from "../libs/expenseFilter"

import * as styles from "./ExpenseListMonthNav.css"

interface ExpenseListMonthNavProps {
  month: string | null
  onChange: (month: string | null) => void
}

const monthLabel = (key: string): string => {
  const parsed = parseMonthKey(key)
  if (!parsed) return key
  return `${parsed.year}/${parsed.month + 1}`
}

export const ExpenseListMonthNav = ({ month, onChange }: ExpenseListMonthNavProps) => {
  const now = new Date()
  const currentKey = formatMonthKey(now.getFullYear(), now.getMonth())
  const activeKey = month ?? currentKey

  const go = (delta: number) => {
    const next = shiftMonthKey(activeKey, delta)
    onChange(next === currentKey ? null : next)
  }

  return (
    <div className={styles.row}>
      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Previous month"
        className={styles.button}
      >
        <ChevronLeftIcon className={styles.icon} />
      </button>
      <span className={styles.label}>{monthLabel(activeKey)}</span>
      <button type="button" onClick={() => go(1)} aria-label="Next month" className={styles.button}>
        <ChevronRightIcon className={styles.icon} />
      </button>
    </div>
  )
}
