import * as styles from "./CategoryDeleteModal.css"

interface CategoryDeleteModalProps {
  name: string
  used: number
  loading: boolean
  onDelete: () => void
  onClose: () => void
}

export const CategoryDeleteModal = ({
  name,
  used,
  loading,
  onDelete,
  onClose,
}: CategoryDeleteModalProps) => {
  const subtitle =
    used > 0
      ? `${used} ${used === 1 ? "expense is" : "expenses are"} tagged with this — they'll become uncategorized.`
      : "No expenses use this category yet."

  return (
    <div className={styles.overlay}>
      <div className={styles.panel}>
        <div className={styles.title}>Delete &quot;{name}&quot;?</div>
        <div className={styles.subtitle}>{subtitle}</div>
        <div className={styles.actions}>
          <button type="button" onClick={onClose} className={styles.cancel}>
            Cancel
          </button>
          <button type="button" onClick={onDelete} disabled={loading} className={styles.confirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
