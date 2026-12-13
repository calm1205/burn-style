import type { ReactNode } from "react"

import * as styles from "./PrimaryButton.css"

interface PrimaryButtonProps {
  type?: "button" | "submit"
  onClick?: () => void
  disabled?: boolean
  children: ReactNode
}

export const PrimaryButton = ({
  type = "button",
  onClick,
  disabled,
  children,
}: PrimaryButtonProps) => (
  <button type={type} onClick={onClick} disabled={disabled} className={styles.button}>
    {children}
  </button>
)
