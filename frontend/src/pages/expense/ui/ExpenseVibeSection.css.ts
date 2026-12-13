import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const section = style({
  display: "flex",
  flexDirection: "column",
  gap: `${space.sm}`,
  padding: `${space.xl} ${space.xl} 0`,
})

export const label = style({
  fontSize: fontSize.xs,
  fontWeight: fontWeight.bold,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: vars.color.gray400,
  selectors: { ".dark &": { color: vars.color.gray500 } },
})
