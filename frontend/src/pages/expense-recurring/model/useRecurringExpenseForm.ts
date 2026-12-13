import { type SubmitEvent, useCallback, useEffect, useState } from "react"
import { useNavigate } from "react-router"

import type { CategoryResponse } from "@/entities/category"
import type { RecurringExpenseCreate, RecurringExpenseUpdate } from "@/entities/expense"
import { api } from "@/shared/api"
import { getErrorMessage } from "@/shared/api"
import { useConfirmDialog } from "@/shared/ui"

import { FREQUENCY_OPTIONS, frequencyKeyFromInterval, todayJst } from "./recurringFrequency"

/** 定期支払の新規/編集フォームの state とハンドラ。uuid 指定時は edit モード。 */
export const useRecurringExpenseForm = (uuid: string | undefined) => {
  const navigate = useNavigate()
  const isEdit = Boolean(uuid)

  const [categories, setCategories] = useState<CategoryResponse[]>([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const { dialogRef, open: openDeleteDialog } = useConfirmDialog()

  const [name, setName] = useState("")
  const [amount, setAmount] = useState("")
  const [frequencyKey, setFrequencyKey] = useState("monthly")
  const [startDate, setStartDate] = useState(todayJst)
  const [categoryUuid, setCategoryUuid] = useState("")

  const fetchRecurringExpenseInitialState = useCallback(async () => {
    try {
      const loadedCategories = await api.getCategories()
      setCategories(loadedCategories)
      if (uuid) {
        const recurringExpense = await api.getRecurringExpense(uuid)
        setName(recurringExpense.name)
        setAmount(recurringExpense.amount.toLocaleString())
        setFrequencyKey(
          frequencyKeyFromInterval(recurringExpense.interval_unit, recurringExpense.interval_count),
        )
        setStartDate(recurringExpense.start_date)
        setCategoryUuid(recurringExpense.category.uuid)
      } else if (loadedCategories.length > 0) {
        setCategoryUuid(loadedCategories[0].uuid)
      }
    } catch (err) {
      setError(getErrorMessage(err, "Failed to fetch data"))
    }
  }, [uuid])

  useEffect(() => {
    void fetchRecurringExpenseInitialState()
  }, [fetchRecurringExpenseInitialState])

  const saveRecurringExpense = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")
    const freq = FREQUENCY_OPTIONS.find((f) => f.key === frequencyKey)
    if (!freq) {
      setError("Invalid frequency")
      return
    }
    setLoading(true)
    const payload = {
      name,
      amount: Number(amount.replace(/,/g, "")),
      interval_unit: freq.unit,
      interval_count: freq.count,
      start_date: startDate,
      category_uuid: categoryUuid,
    }
    try {
      if (isEdit && uuid) {
        await api.updateRecurringExpense(uuid, payload satisfies RecurringExpenseUpdate)
      } else {
        await api.createRecurringExpense(payload satisfies RecurringExpenseCreate)
      }
      void navigate("/expense/recurring")
    } catch (err) {
      setError(getErrorMessage(err, "Failed to save"))
    } finally {
      setLoading(false)
    }
  }

  const deleteRecurringExpense = async () => {
    if (!uuid) return
    setError("")
    setLoading(true)
    try {
      await api.deleteRecurringExpense(uuid)
      dialogRef.current?.close()
      void navigate("/expense/recurring")
    } catch (err) {
      setError(getErrorMessage(err, "Failed to delete"))
    } finally {
      setLoading(false)
    }
  }

  return {
    isEdit,
    categories,
    error,
    loading,
    dialogRef,
    openDeleteDialog,
    name,
    setName,
    amount,
    setAmount,
    frequencyKey,
    setFrequencyKey,
    startDate,
    setStartDate,
    categoryUuid,
    setCategoryUuid,
    saveRecurringExpense,
    deleteRecurringExpense,
  }
}
