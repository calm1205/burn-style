import type { VibeNecessity, VibePlanning, VibeSocial } from "../../common/libs/types"
import { VibePicker } from "./VibePicker"

import * as styles from "./ExpenseVibeSection.css"

interface ExpenseVibeSectionProps {
  social: VibeSocial | null
  planning: VibePlanning | null
  necessity: VibeNecessity | null
  onSocialChange: (v: VibeSocial | null) => void
  onPlanningChange: (v: VibePlanning | null) => void
  onNecessityChange: (v: VibeNecessity | null) => void
}

export const ExpenseVibeSection = (props: ExpenseVibeSectionProps) => {
  return (
    <div className={styles.section}>
      <span className={styles.label}>Vibe</span>
      <VibePicker
        social={props.social}
        planning={props.planning}
        necessity={props.necessity}
        onSocialChange={props.onSocialChange}
        onPlanningChange={props.onPlanningChange}
        onNecessityChange={props.onNecessityChange}
      />
    </div>
  )
}
