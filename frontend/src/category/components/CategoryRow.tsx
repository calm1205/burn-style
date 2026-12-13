import { ChevronDownIcon, ChevronUpIcon } from "../../common/icons"
import { categoryGlyph } from "../../common/libs/category"
import type { CategoryResponse } from "../../common/libs/types"

import * as styles from "./CategoryRow.css"

interface CategoryRowProps {
  category: CategoryResponse
  used: number
  onEdit: () => void
  onMerge: () => void
  mergeDisabled: boolean
  onMoveUp: () => void
  onMoveDown: () => void
  moveUpDisabled: boolean
  moveDownDisabled: boolean
}

export const CategoryRow = ({
  category: c,
  used,
  onEdit,
  onMerge,
  mergeDisabled,
  onMoveUp,
  onMoveDown,
  moveUpDisabled,
  moveDownDisabled,
}: CategoryRowProps) => {
  return (
    <li className={styles.row}>
      <div className={styles.moves}>
        <button
          type="button"
          onClick={onMoveUp}
          disabled={moveUpDisabled}
          aria-label="Move up"
          className={styles.move}
        >
          <ChevronUpIcon className={styles.icon} />
        </button>
        <button
          type="button"
          onClick={onMoveDown}
          disabled={moveDownDisabled}
          aria-label="Move down"
          className={styles.move}
        >
          <ChevronDownIcon className={styles.icon} />
        </button>
      </div>
      <button type="button" onClick={onEdit} className={styles.main}>
        <span className={styles.glyph}>{categoryGlyph(c)}</span>
        <div className={styles.text}>
          <div className={styles.name}>{c.name}</div>
          <div className={styles.used}>
            {used} {used === 1 ? "expense" : "expenses"}
          </div>
        </div>
      </button>
      <button
        type="button"
        onClick={onMerge}
        disabled={mergeDisabled}
        aria-label="Merge into another"
        className={styles.merge}
      >
        ⇄
      </button>
    </li>
  )
}
