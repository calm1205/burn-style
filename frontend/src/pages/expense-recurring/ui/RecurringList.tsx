import { useNavigate } from "react-router"

import { categoryGlyph } from "@/entities/category"
import type { RecurringExpenseResponse } from "@/entities/expense"
import { PlusIcon } from "@/shared/ui"

import { frequencyKeyFromInterval, nextOccurrence, PERIOD_LABEL } from "../model"

import * as styles from "./RecurringList.css"

const formatDate = (iso: string): string => iso.replace(/-/g, "/")

interface RecurringListProps {
  recurringExpenses: RecurringExpenseResponse[]
}

export const RecurringList = ({ recurringExpenses }: RecurringListProps) => {
  const navigate = useNavigate()

  return (
    <div className={styles.card}>
      <div className={styles.list}>
        <button
          type="button"
          onClick={() => {
            void navigate("/expense/recurring/new")
          }}
          className={styles.row}
        >
          <span className={styles.plus}>
            <PlusIcon className={styles.icon} />
          </span>
          <span className={styles.addLabel}>Add recurring</span>
        </button>
        {recurringExpenses.map((r) => {
          const next = nextOccurrence(r.start_date, r.interval_unit, r.interval_count, r.end_date)
          const periodKey = frequencyKeyFromInterval(r.interval_unit, r.interval_count)
          return (
            <button
              key={r.uuid}
              type="button"
              onClick={() => {
                void navigate(`/expense/recurring/${r.uuid}`)
              }}
              className={styles.row}
            >
              <div className={styles.body}>
                <div className={styles.title}>
                  <span>{categoryGlyph(r.category)}</span>
                  <span>{r.name}</span>
                </div>
                {next && <div className={styles.next}>next {formatDate(next)}</div>}
              </div>
              <div className={styles.amountWrap}>
                <span className={styles.amount}>¥{r.amount.toLocaleString("en-US")}</span>
                <span className={styles.period}>{PERIOD_LABEL[periodKey]}</span>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
