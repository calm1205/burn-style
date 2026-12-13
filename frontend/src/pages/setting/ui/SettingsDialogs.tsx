import { ConfirmDialog } from "@/shared/ui"

import type { useSettingsBackup } from "../model/useSettingsBackup"
import type { useSettingsProfile } from "../model/useSettingsProfile"

interface SettingsDialogsProps {
  profile: ReturnType<typeof useSettingsProfile>
  backup: ReturnType<typeof useSettingsBackup>
  loading: boolean
}

export const SettingsDialogs = ({ profile, backup, loading }: SettingsDialogsProps) => {
  return (
    <>
      <ConfirmDialog
        message="All your expense data will be permanently deleted. Are you sure?"
        onConfirm={() => {
          void profile.deleteAccount()
        }}
        loading={loading}
        dialogRef={profile.dialogRef}
      />
      <ConfirmDialog
        message="All existing categories and expenses will be deleted and replaced with the imported data. Continue?"
        onConfirm={() => {
          void backup.importBackup()
        }}
        confirmText="Import"
        loading={loading}
        dialogRef={backup.importDialogRef}
      />
    </>
  )
}
