import * as styles from "./AuthSubmitButton.css"

interface AuthSubmitButtonProps {
  loading: boolean
  loadingLabel: string
  label: string
}

export const AuthSubmitButton = ({ loading, loadingLabel, label }: AuthSubmitButtonProps) => {
  return (
    <button type="submit" disabled={loading} className={styles.button}>
      {loading ? loadingLabel : label}
    </button>
  )
}
