import type { VibeNecessity, VibePlanning, VibeSocial } from "../../common/libs/types"
import { VibePicker } from "./VibePicker"

import * as controls from "../../common/styles/controls.css"

interface FilterSheetVibeSectionProps {
  social: VibeSocial | null
  planning: VibePlanning | null
  necessity: VibeNecessity | null
  onSocialChange: (v: VibeSocial | null) => void
  onPlanningChange: (v: VibePlanning | null) => void
  onNecessityChange: (v: VibeNecessity | null) => void
}

export const FilterSheetVibeSection = ({
  social,
  planning,
  necessity,
  onSocialChange,
  onPlanningChange,
  onNecessityChange,
}: FilterSheetVibeSectionProps) => {
  const hasSelection = social !== null || planning !== null || necessity !== null
  const clear = () => {
    onSocialChange(null)
    onPlanningChange(null)
    onNecessityChange(null)
  }

  return (
    <section>
      <div className={controls.headingRow}>
        <h3 className={controls.heading}>Vibe</h3>
        {hasSelection && (
          <button type="button" onClick={clear} className={controls.clear}>
            clear
          </button>
        )}
      </div>
      <VibePicker
        social={social}
        planning={planning}
        necessity={necessity}
        onSocialChange={onSocialChange}
        onPlanningChange={onPlanningChange}
        onNecessityChange={onNecessityChange}
      />
    </section>
  )
}
