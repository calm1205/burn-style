import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const row = style({
  display: "flex",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "space-between",
  paddingTop: `${space.sm}`,
})

export const button = style({
  display: "flex",
  width: "1.75rem",
  height: "1.75rem",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "9999px",
  border: "none",
  background: "transparent",
  color: vars.color.gray500,
  selectors: { ".dark &": { color: vars.color.gray400 } },
})

export const icon = style({ width: "1rem", height: "1rem" })

export const label = style({
  fontSize: fontSize.xs,
  fontWeight: fontWeight.bold,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: vars.color.gray600,
  selectors: { ".dark &": { color: "#d1d5db" } },
})
