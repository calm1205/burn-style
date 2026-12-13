import { useRecurringList } from "./model"
import { RecurringList, RecurringSummaryCard } from "./ui"

import * as styles from "./RecurringExpenseListPage.css"

export const RecurringExpenseListPage = () => {
  const { recurringExpenses, error, totalMonthly } = useRecurringList()

  return (
    <div className={styles.page}>
      {error && <p className={styles.error}>{error}</p>}

      <RecurringSummaryCard totalMonthly={totalMonthly} />

      <RecurringList recurringExpenses={recurringExpenses} />
    </div>
  )
}
