import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const row = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: `${space.sm}`,
  padding: `${space.sm} 0`,
})

export const chip = style({
  border: "none",
  borderRadius: "0.75rem",
  backgroundColor: `color-mix(in srgb, ${vars.color.primary} 10%, transparent)`,
  padding: `${space.xs} ${space.md}`,
  fontSize: fontSize.xs,
  fontWeight: fontWeight.semibold,
  color: vars.color.primary,
})

export const clear = style({
  border: "none",
  background: "transparent",
  padding: `${space.xs} ${space.sm}`,
  fontSize: fontSize.xs,
  color: vars.color.gray400,
})
