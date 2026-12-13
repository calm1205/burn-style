import { type FilterScope, SCOPE_OPTIONS } from "../libs/expenseFilter"

import * as styles from "./ExpenseListScopeChips.css"

interface ExpenseListScopeChipsProps {
  scope: FilterScope
  onChange: (scope: FilterScope) => void
}

export const ExpenseListScopeChips = ({ scope, onChange }: ExpenseListScopeChipsProps) => (
  <div className={styles.row}>
    {SCOPE_OPTIONS.map((s) => {
      const on = scope === s.scope
      return (
        <button
          key={s.scope}
          type="button"
          onClick={() => onChange(s.scope)}
          className={`${styles.chip} ${on ? styles.on : styles.off}`}
        >
          {s.short}
        </button>
      )
    })}
  </div>
)
