import type { RowsIcon } from "../../common/icons"

import * as styles from "./SettingsRow.css"

export interface SettingsRowAction {
  label: string
  Icon: typeof RowsIcon
  onClick: () => void
  accent?: boolean
  disabled?: boolean
}

interface SettingsRowProps {
  row: SettingsRowAction
  divided: boolean
}

export const SettingsRow = ({ row, divided }: SettingsRowProps) => {
  const { Icon } = row
  return (
    <button
      type="button"
      onClick={row.onClick}
      disabled={row.disabled}
      className={divided ? `${styles.row} ${styles.divided}` : styles.row}
    >
      <span className={row.accent ? styles.iconSlot.accent : styles.iconSlot.plain}>
        <Icon className={styles.icon} />
      </span>
      <span className={styles.label}>{row.label}</span>
    </button>
  )
}
