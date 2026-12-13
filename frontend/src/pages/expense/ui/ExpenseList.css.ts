import { style } from "@vanilla-extract/css"

import { fontSize, space, fontWeight } from "@/shared/ui/theme.css"

export const totalRow = style({
  display: "flex",
  flexShrink: 0,
  alignItems: "center",
  paddingTop: `${space.sm}`,
})

export const total = style({
  fontSize: fontSize.xl,
  fontWeight: fontWeight.bold,
  fontVariantNumeric: "tabular-nums",
})

export const toolbar = style({
  display: "flex",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "space-between",
  gap: `${space.sm}`,
})
