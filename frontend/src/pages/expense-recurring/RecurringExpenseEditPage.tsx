import { useNavigate, useParams } from "react-router"

import { ConfirmDialog } from "@/shared/ui"
import { ArrowLeftIcon } from "@/shared/ui"

import { useRecurringExpenseForm } from "./model"
import { RecurringExpenseFields } from "./ui/RecurringExpenseFields"
import { RecurringExpenseFormFooter } from "./ui/RecurringExpenseFormFooter"

import * as styles from "./RecurringExpenseEditPage.css"

export const RecurringExpenseEditPage = () => {
  const navigate = useNavigate()
  const { uuid } = useParams<{ uuid: string }>()
  const recurringForm = useRecurringExpenseForm(uuid)

  return (
    <form
      onSubmit={(event) => {
        void recurringForm.saveRecurringExpense(event)
      }}
      className={styles.form}
    >
      <div className={styles.bar}>
        <button
          type="button"
          onClick={() => {
            void navigate("/expense/recurring")
          }}
          aria-label="Back"
          className={styles.back}
        >
          <ArrowLeftIcon className={styles.icon} />
        </button>
      </div>

      {recurringForm.error && <p className={styles.error}>{recurringForm.error}</p>}

      <div className={styles.scroll}>
        <RecurringExpenseFields form={recurringForm} />
      </div>

      <RecurringExpenseFormFooter form={recurringForm} />

      <ConfirmDialog
        message={`Stop "${recurringForm.name}"? Past records remain unchanged.`}
        onConfirm={() => {
          void recurringForm.deleteRecurringExpense()
        }}
        confirmText="Stop"
        loading={recurringForm.loading}
        dialogRef={recurringForm.dialogRef}
      />
    </form>
  )
}
