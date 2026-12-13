import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useSearchParams } from "react-router"

import type { CategoryResponse } from "@/entities/category"
import type { ExpenseResponse } from "@/entities/expense"
import { api } from "@/shared/api"
import { getErrorMessage } from "@/shared/api"

import {
  createDefaultMonthExpenseFilter,
  type ExpenseFilter,
  parseExpenseFilterFromSearchParams,
  seedDefaultMonthSearchParams,
  serializeExpenseFilterToSearchParams,
  shouldSeedDefaultMonthQuery,
} from "./model"
import { ExpenseList } from "./ui"

import * as styles from "./ExpenseMonthlyPage.css"
import { error as errorStyle } from "@/shared/ui/controls.css"

export const ExpenseMonthlyPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [expenses, setExpenses] = useState<ExpenseResponse[]>([])
  const [categories, setCategories] = useState<CategoryResponse[]>([])
  const [error, setError] = useState("")
  const seededRef = useRef(false)

  const fetchExpenses = useCallback(async () => {
    try {
      const [loadedExpenses, loadedCategories] = await Promise.all([
        api.getExpenses(),
        api.getCategories(),
      ])
      setExpenses(loadedExpenses)
      setCategories(loadedCategories)
    } catch (err) {
      setError(getErrorMessage(err, "Failed to fetch data"))
    }
  }, [])

  useEffect(() => {
    void fetchExpenses()
  }, [fetchExpenses])

  useEffect(() => {
    if (seededRef.current) return
    if (!shouldSeedDefaultMonthQuery(searchParams)) return
    seededRef.current = true
    setSearchParams(seedDefaultMonthSearchParams(), { replace: true })
  }, [searchParams, setSearchParams])

  const filter = useMemo((): ExpenseFilter => {
    if (shouldSeedDefaultMonthQuery(searchParams)) {
      return createDefaultMonthExpenseFilter()
    }
    return parseExpenseFilterFromSearchParams(searchParams)
  }, [searchParams])

  const onFilterChange = useCallback(
    (next: ExpenseFilter) => {
      setSearchParams(serializeExpenseFilterToSearchParams(next), { replace: true })
    },
    [setSearchParams],
  )

  return (
    <div className={styles.page}>
      {error && <p className={errorStyle}>{error}</p>}
      <ExpenseList
        expenses={expenses}
        categories={categories}
        filter={filter}
        onFilterChange={onFilterChange}
      />
    </div>
  )
}
