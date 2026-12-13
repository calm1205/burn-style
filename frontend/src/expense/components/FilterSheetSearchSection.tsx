import * as controls from "../../common/styles/controls.css"
import * as styles from "./FilterSheetSearchSection.css"

interface FilterSheetSearchSectionProps {
  value: string
  onChange: (v: string) => void
}

export const FilterSheetSearchSection = ({ value, onChange }: FilterSheetSearchSectionProps) => (
  <section>
    <div className={controls.headingRow}>
      <h3 className={controls.heading}>Search</h3>
      {value && (
        <button type="button" onClick={() => onChange("")} className={controls.clear}>
          clear
        </button>
      )}
    </div>
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Name…"
      className={styles.input}
    />
  </section>
)
