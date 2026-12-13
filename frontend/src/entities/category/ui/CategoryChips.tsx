import { useNavigate } from "react-router"

import { categoryGlyph } from "../model/categoryGlyph"
import type { CategoryResponse } from "../model/types"

import * as styles from "./CategoryChips.css"

interface CategoryChipsProps {
  categories: CategoryResponse[]
  selectedUuid: string | null
  onSelect: (uuid: string | null) => void
  label?: string
}

export const CategoryChips = ({
  categories,
  selectedUuid,
  onSelect,
  label,
}: CategoryChipsProps) => {
  const navigate = useNavigate()
  if (categories.length === 0) return null

  return (
    <div className={styles.section}>
      {label && <div className={styles.label}>{label}</div>}
      <div className={styles.wrap}>
        {categories.map((c) => {
          const active = selectedUuid === c.uuid
          return (
            <button
              key={c.uuid}
              type="button"
              onClick={() => onSelect(active ? null : c.uuid)}
              className={active ? styles.chip.on : styles.chip.off}
            >
              <span>{categoryGlyph(c)}</span>
              <span>{c.name}</span>
            </button>
          )
        })}
        <button
          type="button"
          onClick={() => {
            void navigate("/category/new")
          }}
          className={styles.add}
        >
          + Category
        </button>
      </div>
    </div>
  )
}
