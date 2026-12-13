import { style } from "@vanilla-extract/css"

import { heading } from "@/shared/ui/controls.css"
import { space } from "@/shared/ui/theme.css"

export const label = style([heading, { padding: `0 ${space.sm} ${space.sm}` }])
