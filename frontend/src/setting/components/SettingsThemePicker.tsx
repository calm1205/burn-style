import { useState } from "react"

import { applyTheme, getStoredTheme, type ThemeMode } from "../../common/libs/theme"
import { SettingsSectionLabel } from "./SettingsSectionLabel"

import * as styles from "./SettingsThemePicker.css"

const MODES: ThemeMode[] = ["system", "light", "dark"]
const LABELS: Record<ThemeMode, string> = {
  system: "System",
  light: "Light",
  dark: "Dark",
}

export const SettingsThemePicker = () => {
  const [theme, setTheme] = useState<ThemeMode>(getStoredTheme)

  const change = (mode: ThemeMode) => {
    setTheme(mode)
    applyTheme(mode)
  }

  return (
    <div>
      <SettingsSectionLabel>Theme</SettingsSectionLabel>
      <div className={styles.card}>
        <div className={styles.row}>
          {MODES.map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => change(mode)}
              className={theme === mode ? styles.mode.on : styles.mode.off}
            >
              {LABELS[mode]}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
