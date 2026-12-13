import { type SubmitEvent, useCallback, useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router"

import type { CategoryResponse } from "@/entities/category"
import { DEFAULT_VIBE } from "@/entities/expense"
import { api } from "@/shared/api"
import { getErrorMessage } from "@/shared/api"

import { toLocalDatetime } from "./datetime"
import type { ExpenseFormDraft } from "./expenseFormDraft"

/** 新規 expense 作成フォームの state とハンドラ。 */
export const useExpenseCreateForm = () => {
  const navigate = useNavigate()
  const amountRef = useRef<HTMLInputElement>(null)
  const [categories, setCategories] = useState<CategoryResponse[]>([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<ExpenseFormDraft>(() => ({
    name: "",
    amount: "",
    expensedAt: toLocalDatetime(new Date().toISOString()),
    categoryUuid: null,
    vibe: DEFAULT_VIBE,
  }))

  const updateDraftField = <K extends keyof ExpenseFormDraft>(
    key: K,
    value: ExpenseFormDraft[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const fetchCategories = useCallback(async () => {
    try {
      setCategories(await api.getCategories())
    } catch (err) {
      setError(getErrorMessage(err, "Failed to fetch data"))
    }
  }, [])

  useEffect(() => {
    void fetchCategories()
    amountRef.current?.focus()
  }, [fetchCategories])

  const createExpense = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      await api.createExpense({
        name: form.name,
        amount: Number(form.amount.replace(/,/g, "")),
        expensed_at: new Date(form.expensedAt).toISOString(),
        category_uuid: form.categoryUuid,
        vibe: form.vibe,
      })
      void navigate("/")
    } catch (err) {
      setError(getErrorMessage(err, "Failed to create"))
    } finally {
      setLoading(false)
    }
  }

  return { amountRef, categories, error, loading, form, updateDraftField, createExpense }
}
