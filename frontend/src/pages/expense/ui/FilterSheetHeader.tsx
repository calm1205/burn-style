import * as styles from "./FilterSheetHeader.css"

interface FilterSheetHeaderProps {
  onCancel: () => void
  onReset: () => void
}

export const FilterSheetHeader = ({ onCancel, onReset }: FilterSheetHeaderProps) => (
  <div className={styles.bar}>
    <button type="button" onClick={onCancel} className={styles.cancel}>
      Cancel
    </button>
    <h2 className={styles.title}>Filter expenses</h2>
    <button type="button" onClick={onReset} className={styles.reset}>
      Reset
    </button>
  </div>
)
