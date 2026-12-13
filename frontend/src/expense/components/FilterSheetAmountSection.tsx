import * as controls from "../../common/styles/controls.css"
import * as styles from "./FilterSheetAmountSection.css"

interface FilterSheetAmountSectionProps {
  amountMin: number
  amountMax: number
  onAmountMinChange: (v: number) => void
  onAmountMaxChange: (v: number) => void
  onClear: () => void
}

export const FilterSheetAmountSection = ({
  amountMin,
  amountMax,
  onAmountMinChange,
  onAmountMaxChange,
  onClear,
}: FilterSheetAmountSectionProps) => (
  <section>
    <div className={controls.headingRow}>
      <h3 className={controls.heading}>Amount</h3>
      {(amountMin > 0 || amountMax > 0) && (
        <button type="button" onClick={onClear} className={controls.clear}>
          clear
        </button>
      )}
    </div>
    <div className={styles.range}>
      <div className={styles.box}>
        <span className={styles.muted}>¥</span>
        <input
          type="number"
          inputMode="numeric"
          placeholder="min"
          value={amountMin || ""}
          onChange={(e) => onAmountMinChange(Number(e.target.value) || 0)}
          className={styles.input}
        />
      </div>
      <span className={styles.muted}>—</span>
      <div className={styles.box}>
        <span className={styles.muted}>¥</span>
        <input
          type="number"
          inputMode="numeric"
          placeholder="max"
          value={amountMax || ""}
          onChange={(e) => onAmountMaxChange(Number(e.target.value) || 0)}
          className={styles.input}
        />
      </div>
    </div>
  </section>
)
