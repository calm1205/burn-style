import { RecurringList } from "../components/RecurringList"
import { RecurringSummaryCard } from "../components/RecurringSummaryCard"
import { useRecurringList } from "../hooks/useRecurringList"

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
