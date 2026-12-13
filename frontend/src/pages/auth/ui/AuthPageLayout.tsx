import type { ReactNode, SubmitEvent } from "react"
import { Link } from "react-router"

import * as styles from "./AuthPageLayout.css"

interface AuthPageLayoutProps {
  title: string
  onSubmit: (e: SubmitEvent<HTMLFormElement>) => void
  error: string
  footer: { text: string; linkTo: string; linkLabel: string }
  children: ReactNode
}

export const AuthPageLayout = ({
  title,
  onSubmit,
  error,
  footer,
  children,
}: AuthPageLayoutProps) => {
  return (
    <div className={styles.page}>
      <form onSubmit={onSubmit} className={styles.form}>
        <h1 className={styles.title}>{title}</h1>

        <div className={styles.fields}>{children}</div>

        {error && <p className={styles.error}>{error}</p>}

        <p className={styles.footer}>
          {footer.text}
          <Link to={footer.linkTo} className={styles.link}>
            {footer.linkLabel}
          </Link>
        </p>
      </form>
    </div>
  )
}
