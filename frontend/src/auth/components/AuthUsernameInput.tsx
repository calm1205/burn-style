import { Cross2Icon } from "../../common/icons"

import * as styles from "./AuthUsernameInput.css"

interface AuthUsernameInputProps {
  value: string
  onChange: (v: string) => void
  loading: boolean
  onClear?: () => void
}

export const AuthUsernameInput = ({
  value,
  onChange,
  loading,
  onClear,
}: AuthUsernameInputProps) => {
  return (
    <div className={styles.field}>
      <label htmlFor="username" className={styles.label}>
        Username
      </label>
      <div className={styles.wrap}>
        <input
          id="username"
          type="text"
          placeholder="Warren Buffett"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
          maxLength={50}
          disabled={loading}
          className={onClear ? `${styles.input} ${styles.inputWithClear}` : styles.input}
        />
        {onClear && value && !loading && (
          <button type="button" onClick={onClear} className={styles.clear}>
            <Cross2Icon className={styles.clearIcon} />
          </button>
        )}
      </div>
    </div>
  )
}
