import { TrashIcon } from "../icons"

import * as styles from "./DeleteButton.css"

interface DeleteButtonProps {
  onClick: () => void
  disabled?: boolean
  label?: string
}

export const DeleteButton = ({ onClick, disabled, label = "Delete" }: DeleteButtonProps) => (
  <button type="button" onClick={onClick} disabled={disabled} className={styles.button}>
    <TrashIcon className={styles.icon} />
    {label}
  </button>
)
