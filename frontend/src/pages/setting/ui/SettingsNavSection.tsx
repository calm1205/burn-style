import { useNavigate } from "react-router"

import { CounterClockwiseClockIcon, RowsIcon } from "@/shared/ui"

import { SettingsRow, type SettingsRowAction } from "./SettingsRow"

import * as styles from "./SettingsNavSection.css"

export const SettingsNavSection = () => {
  const navigate = useNavigate()

  const rows: SettingsRowAction[] = [
    {
      label: "Categories",
      Icon: RowsIcon,
      onClick: () => {
        void navigate("/category")
      },
      accent: true,
    },
    {
      label: "Recurring",
      Icon: CounterClockwiseClockIcon,
      onClick: () => {
        void navigate("/expense/recurring")
      },
      accent: true,
    },
  ]

  return (
    <div className={styles.card}>
      {rows.map((row, i) => (
        <SettingsRow key={row.label} row={row} divided={i > 0} />
      ))}
    </div>
  )
}
