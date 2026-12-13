import { categoryGlyph } from "../../common/libs/category"
import type { CategoryResponse } from "../../common/libs/types"

import * as styles from "./CategoryMergeModal.css"

interface CategoryMergeModalProps {
  source: CategoryResponse
  candidates: CategoryResponse[]
  usage: Record<string, number>
  loading: boolean
  onMerge: (targetUuid: string) => void
  onClose: () => void
}

export const CategoryMergeModal = ({
  source,
  candidates,
  usage,
  loading,
  onMerge,
  onClose,
}: CategoryMergeModalProps) => {
  const sourceUsed = usage[source.uuid] ?? 0
  const subtitle =
    sourceUsed > 0
      ? `${sourceUsed} ${sourceUsed === 1 ? "expense" : "expenses"} will be re-tagged. "${source.name}" will then be removed.`
      : `"${source.name}" will be removed.`

  return (
    <div className={styles.overlay}>
      <div className={styles.panel}>
        <div className={styles.title}>Merge &quot;{source.name}&quot; into…</div>
        <div className={styles.subtitle}>{subtitle}</div>
        <div className={styles.list}>
          {candidates.map((targetCategory) => (
            <button
              key={targetCategory.uuid}
              type="button"
              disabled={loading}
              onClick={() => onMerge(targetCategory.uuid)}
              className={styles.target}
            >
              <span className={styles.glyph}>{categoryGlyph(targetCategory)}</span>
              <span className={styles.name}>{targetCategory.name}</span>
              <span className={styles.count}>{usage[targetCategory.uuid] ?? 0}</span>
            </button>
          ))}
        </div>
        <button type="button" onClick={onClose} className={styles.cancel}>
          Cancel
        </button>
      </div>
    </div>
  )
}
