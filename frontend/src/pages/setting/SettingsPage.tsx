import { useState } from "react"
import { useOutletContext } from "react-router"

import type { UserResponse } from "@/entities/user"

import { useSettingsBackup, useSettingsProfile } from "./model"
import {
  SettingsAccountSection,
  SettingsDialogs,
  SettingsImportExportSection,
  SettingsNavSection,
  SettingsProfileHeader,
  SettingsStatusMessages,
  SettingsThemePicker,
} from "./ui"

import * as styles from "./SettingsPage.css"

interface OutletContext {
  user: UserResponse | null
  onLogout: () => void
  refreshUser: () => Promise<void>
}

export const SettingsPage = () => {
  const { user, onLogout, refreshUser } = useOutletContext<OutletContext>()
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [loading, setLoading] = useState(false)

  const profile = useSettingsProfile({ user, refreshUser, setError, setLoading })
  const backup = useSettingsBackup({ userName: user?.name, setError, setSuccess, setLoading })

  return (
    <div className={styles.page}>
      <SettingsStatusMessages error={error} success={success} />

      <SettingsProfileHeader name={user?.name} profile={profile} loading={loading} />

      <SettingsNavSection />

      <SettingsThemePicker />

      <SettingsImportExportSection
        loading={loading}
        fileInputRef={backup.fileInputRef}
        onExport={() => {
          void backup.exportBackup()
        }}
        onFileSelect={backup.selectImportFile}
      />

      <SettingsAccountSection
        loading={loading}
        onLogout={onLogout}
        onOpenDelete={profile.openDeleteDialog}
      />

      <SettingsDialogs profile={profile} backup={backup} loading={loading} />
    </div>
  )
}
