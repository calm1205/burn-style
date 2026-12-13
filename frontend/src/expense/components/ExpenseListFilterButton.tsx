import { MixerHorizontalIcon } from "../../common/icons"

import * as styles from "./ExpenseListFilterButton.css"

interface ExpenseListFilterButtonProps {
  filterCount: number
  onClick: () => void
}

export const ExpenseListFilterButton = ({ filterCount, onClick }: ExpenseListFilterButtonProps) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="Filter"
    className={filterCount > 0 ? styles.button.on : styles.button.off}
  >
    <MixerHorizontalIcon className={styles.icon} />
    {filterCount > 0 && <span className={styles.badge}>{filterCount}</span>}
  </button>
)
