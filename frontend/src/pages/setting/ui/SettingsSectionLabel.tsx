import type { ReactNode } from "react"

import * as styles from "./SettingsSectionLabel.css"

interface SettingsSectionLabelProps {
  children: ReactNode
}

export const SettingsSectionLabel = ({ children }: SettingsSectionLabelProps) => (
  <div className={styles.label}>{children}</div>
)
