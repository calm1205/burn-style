import { style } from "@vanilla-extract/css"

import { vars, space } from "@/shared/ui/theme.css"

export const presets = style({
  marginBottom: `${space.sm}`,
  display: "flex",
  flexWrap: "wrap",
  gap: `${space.sm}`,
})

export const range = style({ display: "flex", alignItems: "center", gap: `${space.sm}` })

export const dash = style({ flexShrink: 0, color: vars.color.gray400 })
