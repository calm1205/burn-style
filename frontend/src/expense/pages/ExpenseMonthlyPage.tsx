import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useSearchParams } from "react-router"

import { api } from "../../common/libs/api"
import { getErrorMessage } from "../../common/libs/client"
import type { CategoryResponse, ExpenseResponse } from "../../common/libs/types"
import { ExpenseList } from "../components/ExpenseList"
import type { ExpenseFilter } from "../libs/expenseFilter"
import {
  createDefaultMonthExpenseFilter,
  parseExpenseFilterFromSearchParams,
  seedDefaultMonthSearchParams,
  serializeExpenseFilterToSearchParams,
  shouldSeedDefaultMonthQuery,
} from "../libs/expenseFilterQuery"

import { error as errorStyle } from "../../common/styles/controls.css"
import * as styles from "./ExpenseMonthlyPage.css"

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
    fetchExpenses()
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
