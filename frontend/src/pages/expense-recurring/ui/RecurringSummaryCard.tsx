import * as styles from "./RecurringSummaryCard.css"

interface RecurringSummaryCardProps {
  totalMonthly: number
}

export const RecurringSummaryCard = ({ totalMonthly }: RecurringSummaryCardProps) => (
  <div className={styles.card}>
    <div className={styles.caption}>Every month</div>
    <div className={styles.total}>¥{totalMonthly.toLocaleString("en-US")}</div>
  </div>
)
