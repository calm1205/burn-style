import { useMemo } from "react"
import { useNavigate } from "react-router"

import { categoryGlyph } from "@/entities/category"
import type { CategoryResponse } from "@/entities/category"
import type { ExpenseResponse } from "@/entities/expense"

import * as styles from "./ExpenseFlatList.css"

const pad = (n: number) => String(n).padStart(2, "0")

const dateTimeLabel = (iso: string): string => {
  const d = new Date(iso)
  return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

interface ExpenseFlatListProps {
  expenses: ExpenseResponse[]
  categories?: CategoryResponse[]
  emptyLabel?: string
}

export const ExpenseFlatList = ({
  expenses,
  categories = [],
  emptyLabel = "No expenses yet",
}: ExpenseFlatListProps) => {
  const navigate = useNavigate()
  const categoryByUuid = useMemo(() => new Map(categories.map((c) => [c.uuid, c])), [categories])
  if (expenses.length === 0) {
    return <p className={styles.empty}>{emptyLabel}</p>
  }

  return (
    <ul className={styles.list}>
      {expenses.map((e) => {
        const summary = e.category
        const full = summary ? categoryByUuid.get(summary.uuid) : undefined
        const hasSymbol = !!full?.symbol?.trim()
        const glyph = full ?? (summary ? { name: summary.name, symbol: null } : null)
        return (
          <li key={e.uuid} className={styles.item}>
            <button
              type="button"
              onClick={() => {
                void navigate(`/expense/${e.uuid}`)
              }}
              className={styles.row}
            >
              <span className={styles.glyph}>{glyph ? categoryGlyph(glyph) : "·"}</span>
              <div className={styles.body}>
                <div className={styles.name}>{e.name}</div>
                <div className={styles.meta}>
                  {hasSymbol
                    ? dateTimeLabel(e.expensed_at)
                    : `${summary?.name ?? "Uncategorized"} · ${dateTimeLabel(e.expensed_at)}`}
                </div>
              </div>
              <span className={styles.amount}>¥{e.amount.toLocaleString()}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
