import { useParams } from "react-router"

import { ConfirmDialog } from "@/shared/ui"
import { DeleteButton } from "@/shared/ui"
import { PrimaryButton } from "@/shared/ui"

import { useExpenseEditForm } from "./model"
import { ExpenseDateTimeInput } from "./ui/ExpenseDateTimeInput"
import { ExpenseFormFields } from "./ui/ExpenseFormFields"

import * as styles from "./ExpenseDetailPage.css"

export const ExpenseDetailPage = () => {
  const { uuid } = useParams<{ uuid: string }>()
  const expenseForm = useExpenseEditForm(uuid)

  if (!expenseForm.expense && !expenseForm.error) {
    return null
  }

  return (
    <form
      onSubmit={(event) => {
        void expenseForm.updateExpense(event)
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
        />
      </div>

      <div className={styles.footer}>
        <PrimaryButton
          type="submit"
          disabled={expenseForm.loading || !expenseForm.form.name || !expenseForm.form.amount}
        >
          {expenseForm.loading ? "Updating…" : "Update"}
        </PrimaryButton>
        <DeleteButton onClick={expenseForm.openDeleteDialog} disabled={expenseForm.loading} />
      </div>

      <ConfirmDialog
        message="Delete this expense?"
        onConfirm={() => {
          void expenseForm.deleteExpense()
        }}
        loading={expenseForm.loading}
        dialogRef={expenseForm.dialogRef}
      />
    </form>
  )
}
