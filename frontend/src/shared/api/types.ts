export interface RegisterOptionsResponse {
  options: PublicKeyCredentialCreationOptionsJSON
}

export interface RegisterVerifyResponse {
  message: string
}

export interface SignInOptionsResponse {
  options: PublicKeyCredentialRequestOptionsJSON
}

export interface SignInVerifyResponse {
  access_token: string
  token_type: string
}

export interface CategoryResponse {
  uuid: string
  name: string
  symbol: string | null
  position: number
}

export interface CategoryCreate {
  name: string
  symbol?: string | null
}

export interface CategoryUpdate {
  name?: string
  symbol?: string | null
}

export interface CategoryMergeRequest {
  target_uuid: string
}

export interface CategoryReorderRequest {
  uuids: string[]
}

export interface UserResponse {
  uuid: string
  name: string
}

export interface ImportResponse {
  categories_count: number
  expenses_count: number
  recurring_expenses_count: number
  message: string
}

export type VibeSocial = "SOLO" | "WITH_SOMEONE"
export type VibePlanning = "ROUTINE" | "SPONTANEOUS"
export type VibeNecessity = "NEEDED" | "WANTED"

export interface Vibe {
  social: VibeSocial | null
  planning: VibePlanning | null
  necessity: VibeNecessity | null
}

export interface ExpenseCategorySummary {
  uuid: string
  name: string
}

export interface ExpenseResponse {
  uuid: string
  name: string
  amount: number
  expensed_at: string
  created_at: string
  updated_at: string
  deleted_at: string | null
  category: ExpenseCategorySummary | null
  vibe: Vibe
  recurring_expense_uuid: string | null
}

export interface ExpenseCreate {
  name: string
  amount: number
  expensed_at: string
  category_uuid?: string | null
  vibe?: Vibe | null
}

export interface ExpenseUpdate {
  name?: string
  amount?: number
  expensed_at?: string
  category_uuid?: string | null
  vibe?: Vibe | null
}

/** 定期支出に載るカテゴリ。entities 同士は参照しないので形だけ揃える。 */
export interface RecurringCategory {
  uuid: string
  name: string
  symbol: string | null
  position: number
}

export type IntervalUnit = "WEEK" | "MONTH"

export interface RecurringExpenseResponse {
  uuid: string
  name: string
  amount: number
  category: RecurringCategory
  interval_unit: IntervalUnit
  interval_count: number
  start_date: string
  end_date: string | null
  created_at: string
  updated_at: string
}

export interface RecurringExpenseCreate {
  name: string
  amount: number
  category_uuid: string
  interval_unit: IntervalUnit
  interval_count: number
  start_date: string
  end_date?: string | null
}

export interface RecurringExpenseUpdate {
  name?: string
  amount?: number
  category_uuid?: string
  interval_unit?: IntervalUnit
  interval_count?: number
  start_date?: string
  end_date?: string | null
}

export interface RecurringExpenseDueResponse {
  uuid: string
  name: string
  amount: number
  category: RecurringCategory
  missed_count: number
  missed_dates: string[]
}

export interface RecurringExpenseRecordRequest {
  count?: number
  expensed_at?: string
}
