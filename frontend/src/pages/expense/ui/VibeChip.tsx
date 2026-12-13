import * as styles from "./VibeChip.css"

interface VibeChipProps {
  active: boolean
  label: string
  onClick: () => void
}

export const VibeChip = ({ active, label, onClick }: VibeChipProps) => (
  <button type="button" onClick={onClick} className={active ? styles.state.on : styles.state.off}>
    {label}
  </button>
)
