import { categoryGlyph } from "../../common/libs/category"
import type { CategoryResponse } from "../../common/libs/types"

import * as controls from "../../common/styles/controls.css"

interface FilterSheetCategorySectionProps {
  categories: CategoryResponse[]
  selectedUuids: string[]
  onToggle: (uuid: string) => void
  onClear: () => void
}

export const FilterSheetCategorySection = ({
  categories,
  selectedUuids,
  onToggle,
  onClear,
}: FilterSheetCategorySectionProps) => {
  if (categories.length === 0) return null

  return (
    <section>
      <div className={controls.headingRow}>
        <h3 className={controls.heading}>Categories</h3>
        {selectedUuids.length > 0 && (
          <button type="button" onClick={onClear} className={controls.clear}>
            clear
          </button>
        )}
      </div>
      <div className={controls.wrap}>
        {categories.map((c) => {
          const on = selectedUuids.includes(c.uuid)
          return (
            <button
              key={c.uuid}
              type="button"
              onClick={() => onToggle(c.uuid)}
              className={`${controls.pill} ${on ? controls.pillOn : controls.pillOff}`}
            >
              <span>{categoryGlyph(c)}</span>
              <span>{c.name}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
