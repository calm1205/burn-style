import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const bar = style({
  display: "flex",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "space-between",
  padding: `${space.md} ${space.lg} ${space.sm}`,
})

export const textButton = style({
  border: "none",
  background: "transparent",
  padding: 0,
  fontSize: fontSize.sm,
  fontWeight: fontWeight.medium,
  color: vars.color.primary,
})

export const title = style({ fontSize: fontSize.md, fontWeight: fontWeight.semibold })

export const save = style({
  border: "none",
  background: "transparent",
  padding: 0,
  fontSize: fontSize.sm,
  fontWeight: fontWeight.bold,
  color: vars.color.primary,
  selectors: {
    "&:disabled": { color: vars.color.gray300 },
    ".dark &:disabled": { color: vars.color.gray600 },
  },
})
