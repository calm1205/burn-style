import * as styles from "./SettingsStatusMessages.css"

interface SettingsStatusMessagesProps {
  error: string
  success: string
}

export const SettingsStatusMessages = ({ error, success }: SettingsStatusMessagesProps) => {
  return (
    <>
      {error && <p className={styles.error}>{error}</p>}
      {success && <p className={styles.success}>{success}</p>}
    </>
  )
}
