import { useNavigate, useParams } from "react-router"

import { ConfirmDialog } from "../../common/components/ConfirmDialog"
import { ArrowLeftIcon } from "../../common/icons"
import { RecurringExpenseFields } from "../components/RecurringExpenseFields"
import { RecurringExpenseFormFooter } from "../components/RecurringExpenseFormFooter"
import { useRecurringExpenseForm } from "../hooks/useRecurringExpenseForm"

import * as styles from "./RecurringExpenseEditPage.css"

export const RecurringExpenseEditPage = () => {
  const navigate = useNavigate()
  const { uuid } = useParams<{ uuid: string }>()
  const recurringForm = useRecurringExpenseForm(uuid)

  return (
    <form onSubmit={recurringForm.saveRecurringExpense} className={styles.form}>
      <div className={styles.bar}>
        <button
          type="button"
          onClick={() => navigate("/expense/recurring")}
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
        onConfirm={recurringForm.deleteRecurringExpense}
        confirmText="Stop"
        loading={recurringForm.loading}
        dialogRef={recurringForm.dialogRef}
      />
    </form>
  )
}
