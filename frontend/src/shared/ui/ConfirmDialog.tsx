import { useRef } from "react"

import * as styles from "./ConfirmDialog.css"

interface ConfirmDialogProps {
  message: string
  onConfirm: () => void
  confirmText?: string
  loading?: boolean
}

export const useConfirmDialog = () => {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const open = () => dialogRef.current?.showModal()
  return { dialogRef, open }
}

export const ConfirmDialog = ({
  message,
  onConfirm,
  confirmText = "Delete",
  loading = false,
  dialogRef,
}: ConfirmDialogProps & {
  dialogRef: React.RefObject<HTMLDialogElement | null>
}) => {
  return (
    <dialog ref={dialogRef} className={styles.dialog}>
      <p className={styles.message}>{message}</p>
      <div className={styles.actions}>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          disabled={loading}
          className={styles.cancel}
        >
          Cancel
        </button>
        <button type="button" onClick={onConfirm} disabled={loading} className={styles.confirm}>
          {confirmText}
        </button>
      </div>
    </dialog>
  )
}
