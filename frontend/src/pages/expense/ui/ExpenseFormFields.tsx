import type { RefObject } from "react"

import type { CategoryResponse } from "@/entities/category"
import { CategoryChips } from "@/entities/category"

import type { ExpenseFormDraft } from "../model"
import { ExpenseAmountInput } from "./ExpenseAmountInput"
import { ExpenseNameInput } from "./ExpenseNameInput"
import { ExpenseVibeSection } from "./ExpenseVibeSection"

import * as styles from "./ExpenseFormFields.css"

interface ExpenseFormFieldsProps {
  values: ExpenseFormDraft
  onChange: <K extends keyof ExpenseFormDraft>(key: K, value: ExpenseFormDraft[K]) => void
  categories: CategoryResponse[]
  amountRef?: RefObject<HTMLInputElement | null>
}

export const ExpenseFormFields = ({
  values,
  onChange,
  categories,
  amountRef,
}: ExpenseFormFieldsProps) => {
  return (
    <div className={styles.root}>
      <ExpenseAmountInput
        value={values.amount}
        onChange={(v) => onChange("amount", v)}
        inputRef={amountRef}
      />
      <ExpenseNameInput value={values.name} onChange={(v) => onChange("name", v)} />
      <CategoryChips
        categories={categories}
        selectedUuid={values.categoryUuid}
        onSelect={(v) => onChange("categoryUuid", v)}
      />
      <ExpenseVibeSection
        social={values.vibe.social}
        planning={values.vibe.planning}
        necessity={values.vibe.necessity}
        onSocialChange={(social) => onChange("vibe", { ...values.vibe, social })}
        onPlanningChange={(planning) => onChange("vibe", { ...values.vibe, planning })}
        onNecessityChange={(necessity) => onChange("vibe", { ...values.vibe, necessity })}
      />
    </div>
  )
}
