import { CheckIcon, Pencil1Icon, ResetIcon } from "@/shared/ui"

import type { useSettingsProfile } from "../model/useSettingsProfile"

import * as styles from "./SettingsProfileHeader.css"

interface SettingsProfileHeaderProps {
  name: string | undefined
  profile: ReturnType<typeof useSettingsProfile>
  loading: boolean
}

export const SettingsProfileHeader = ({ name, profile, loading }: SettingsProfileHeaderProps) => {
  const { editing, name: draftName, setName, startEdit, updateProfile, setEditing } = profile

  return (
    <div className={styles.row}>
      <div className={styles.body}>
        {editing ? (
          <div className={styles.editRow}>
            <input
              type="text"
              value={draftName}
              onChange={(e) => setName(e.target.value)}
              maxLength={50}
              className={styles.nameInput}
            />
            <button
              type="button"
              onClick={() => {
                void updateProfile()
              }}
              disabled={loading}
              className={styles.save}
            >
              <CheckIcon className={styles.icon} />
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              disabled={loading}
              className={styles.cancel}
            >
              <ResetIcon className={styles.icon} />
            </button>
          </div>
        ) : (
          <button type="button" onClick={startEdit} className={styles.display}>
            <span className={styles.name}>{name ?? "---"}</span>
            <Pencil1Icon className={styles.pencil} />
          </button>
        )}
      </div>
    </div>
  )
}
