import { useEffect, useRef, useState } from "react"

import { PrimaryButton } from "../../common/components/PrimaryButton"
import type { CategoryResponse } from "../../common/libs/types"
import {
  applyPeriodPreset,
  createDefaultExpenseFilter,
  type ExpenseFilter,
} from "../libs/expenseFilter"
import { FilterSheetAmountSection } from "./FilterSheetAmountSection"
import { FilterSheetCategorySection } from "./FilterSheetCategorySection"
import { FilterSheetDateSection } from "./FilterSheetDateSection"
import { FilterSheetHeader } from "./FilterSheetHeader"
import { FilterSheetRecurringSection } from "./FilterSheetRecurringSection"
import { FilterSheetSearchSection } from "./FilterSheetSearchSection"
import { FilterSheetVibeSection } from "./FilterSheetVibeSection"

import * as styles from "./ExpenseFilterSheet.css"

interface ExpenseFilterSheetProps {
  open: boolean
  onClose: () => void
  filter: ExpenseFilter
  onApply: (f: ExpenseFilter) => void
  categories: CategoryResponse[]
}

export const ExpenseFilterSheet = ({
  open,
  onClose,
  filter,
  onApply,
  categories,
}: ExpenseFilterSheetProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [draft, setDraft] = useState<ExpenseFilter>(filter)

  useEffect(() => {
    if (open) {
      setDraft(filter)
      dialogRef.current?.showModal()
    } else {
      dialogRef.current?.close()
    }
  }, [open, filter])

  const toggleCategory = (uuid: string) => {
    setDraft((d) =>
      d.categoryUuids.includes(uuid)
        ? { ...d, categoryUuids: d.categoryUuids.filter((u) => u !== uuid) }
        : { ...d, categoryUuids: [...d.categoryUuids, uuid] },
    )
  }

  const apply = () => {
    onApply(draft)
    onClose()
  }

  const reset = () => setDraft(createDefaultExpenseFilter())

  return (
    <dialog ref={dialogRef} onClose={onClose} className={styles.dialog}>
      <div className={styles.column}>
        <FilterSheetHeader onCancel={onClose} onReset={reset} />

        <div className={styles.body}>
          <FilterSheetSearchSection
            value={draft.searchQuery}
            onChange={(v) => setDraft({ ...draft, searchQuery: v })}
          />
          <FilterSheetDateSection
            scope={draft.scope}
            start={draft.dateStart}
            end={draft.dateEnd}
            onPeriodPreset={(scope) => setDraft((d) => applyPeriodPreset(d, scope))}
            onStartChange={(v) => setDraft((d) => ({ ...d, dateStart: v }))}
            onEndChange={(v) => setDraft((d) => ({ ...d, dateEnd: v }))}
          />
          <FilterSheetRecurringSection
            mode={draft.recurringMode}
            onChange={(v) => setDraft({ ...draft, recurringMode: v })}
          />
          <FilterSheetCategorySection
            categories={categories}
            selectedUuids={draft.categoryUuids}
            onToggle={toggleCategory}
            onClear={() => setDraft({ ...draft, categoryUuids: [] })}
          />
          <FilterSheetAmountSection
            amountMin={draft.amountMin}
            amountMax={draft.amountMax}
            onAmountMinChange={(v) => setDraft({ ...draft, amountMin: v })}
            onAmountMaxChange={(v) => setDraft({ ...draft, amountMax: v })}
            onClear={() => setDraft({ ...draft, amountMin: 0, amountMax: 0 })}
          />
          <FilterSheetVibeSection
            social={draft.vibeSocial}
            planning={draft.vibePlanning}
            necessity={draft.vibeNecessity}
            onSocialChange={(v) => setDraft({ ...draft, vibeSocial: v })}
            onPlanningChange={(v) => setDraft({ ...draft, vibePlanning: v })}
            onNecessityChange={(v) => setDraft({ ...draft, vibeNecessity: v })}
          />
        </div>

        <div className={styles.footer}>
          <PrimaryButton onClick={apply}>Apply</PrimaryButton>
        </div>
      </div>
    </dialog>
  )
}
