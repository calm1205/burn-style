import type { Vibe } from "@/shared/api"

export type {
  ExpenseCategorySummary,
  ExpenseCreate,
  ExpenseResponse,
  ExpenseUpdate,
  IntervalUnit,
  RecurringCategory,
  RecurringExpenseCreate,
  RecurringExpenseDueResponse,
  RecurringExpenseRecordRequest,
  RecurringExpenseResponse,
  RecurringExpenseUpdate,
  Vibe,
  VibeNecessity,
  VibePlanning,
  VibeSocial,
} from "@/shared/api"

export const DEFAULT_VIBE: Vibe = {
  social: "SOLO",
  planning: "ROUTINE",
  necessity: "NEEDED",
}

export const NULL_VIBE: Vibe = {
  social: null,
  planning: null,
  necessity: null,
}
