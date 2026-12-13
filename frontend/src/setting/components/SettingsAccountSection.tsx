import { ExitIcon, TrashIcon } from "../../common/icons"
import { SettingsSectionLabel } from "./SettingsSectionLabel"

import * as styles from "./SettingsAccountSection.css"

interface SettingsAccountSectionProps {
  loading: boolean
  onLogout: () => void
  onOpenDelete: () => void
}

export const SettingsAccountSection = ({
  loading,
  onLogout,
  onOpenDelete,
}: SettingsAccountSectionProps) => (
  <div>
    <SettingsSectionLabel>Account</SettingsSectionLabel>
    <div className={styles.card}>
      <button type="button" onClick={onLogout} className={styles.row}>
        <span className={styles.iconSlot}>
          <ExitIcon className={styles.icon} />
        </span>
        <div className={styles.labelWrap}>
          <div className={styles.label}>Log out</div>
        </div>
      </button>
      <button type="button" onClick={onOpenDelete} disabled={loading} className={styles.danger}>
        <span className={styles.dangerIcon}>
          <TrashIcon className={styles.icon} />
        </span>
        <div className={styles.labelWrap}>
          <div className={styles.label}>Delete account</div>
        </div>
      </button>
    </div>
  </div>
)
