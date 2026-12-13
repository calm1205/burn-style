import { ExpenseCategoryChips } from "../../expense/components/ExpenseCategoryChips"
import type { useRecurringExpenseForm } from "../hooks/useRecurringExpenseForm"
import { RecurringFrequencyPicker } from "./RecurringFrequencyPicker"

import * as styles from "./RecurringExpenseFields.css"

interface RecurringExpenseFieldsProps {
  form: ReturnType<typeof useRecurringExpenseForm>
}

export const RecurringExpenseFields = ({ form }: RecurringExpenseFieldsProps) => {
  return (
    <div className={styles.stack}>
      <div className={styles.block}>
        <span className={styles.label}>Recurring title</span>
        <input
          type="text"
          value={form.name}
          onChange={(e) => form.setName(e.target.value)}
          required
          maxLength={100}
          placeholder="House cleaner"
          className={styles.titleInput}
        />
        <div className={styles.rule} />
      </div>
      <div className={styles.blockSpaced}>
        <span className={styles.label}>Recurring amount</span>
        <div className={styles.amountRow}>
          <span className={styles.yen}>¥</span>
          <input
            type="text"
            inputMode="numeric"
            value={form.amount}
            onChange={(e) => {
              const digits = e.target.value.replace(/[^0-9]/g, "")
              form.setAmount(digits ? Number(digits).toLocaleString() : "")
            }}
            required
            placeholder="0"
            className={styles.amountInput}
          />
        </div>
        <div className={styles.rule} />
      </div>
      <div className={styles.blockSpaced}>
        <span className={styles.label}>Start date</span>
        <input
          type="date"
          value={form.startDate}
          onChange={(e) => form.setStartDate(e.target.value)}
          onClick={(e) => e.currentTarget.showPicker?.()}
          required
          className={styles.dateInput}
        />
        <div className={styles.rule} />
      </div>
      <ExpenseCategoryChips
        categories={form.categories}
        selectedUuid={form.categoryUuid || null}
        onSelect={(v) => form.setCategoryUuid(v ?? "")}
        label="Category"
      />
      <RecurringFrequencyPicker selectedKey={form.frequencyKey} onChange={form.setFrequencyKey} />
    </div>
  )
}
