import { PrimaryButton } from "@/shared/ui"

import { useExpenseCreateForm } from "./model"
import { ExpenseDateTimeInput } from "./ui/ExpenseDateTimeInput"
import { ExpenseFormFields } from "./ui/ExpenseFormFields"

import * as styles from "./ExpensesPage.css"

export const ExpensesPage = () => {
  const expenseForm = useExpenseCreateForm()

  return (
    <form
      onSubmit={(event) => {
        void expenseForm.createExpense(event)
      }}
      className={styles.form}
    >
      <div className={styles.dateRow}>
        <ExpenseDateTimeInput
          value={expenseForm.form.expensedAt}
          onChange={(v) => expenseForm.updateDraftField("expensedAt", v)}
        />
      </div>

      {expenseForm.error && <p className={styles.error}>{expenseForm.error}</p>}

      <div className={styles.scroll}>
        <ExpenseFormFields
          values={expenseForm.form}
          onChange={expenseForm.updateDraftField}
          categories={expenseForm.categories}
          amountRef={expenseForm.amountRef}
        />
      </div>

      <div className={styles.footer}>
        <PrimaryButton
          type="submit"
          disabled={expenseForm.loading || !expenseForm.form.name || !expenseForm.form.amount}
        >
          {expenseForm.loading ? "Saving…" : "Save"}
        </PrimaryButton>
      </div>
    </form>
  )
}
