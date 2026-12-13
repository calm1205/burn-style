import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const bar = style({
  display: "flex",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "space-between",
  borderBottom: `1px solid ${vars.color.gray100}`,
  padding: `${space.md} ${space.lg}`,
  selectors: { ".dark &": { borderBottomColor: vars.color.gray700 } },
})

export const cancel = style({
  border: "none",
  background: "transparent",
  padding: 0,
  fontSize: fontSize.sm,
  fontWeight: fontWeight.medium,
  color: vars.color.primary,
})

export const title = style({ fontSize: fontSize.sm, fontWeight: fontWeight.semibold })

export const reset = style({
  border: "none",
  background: "transparent",
  padding: 0,
  fontSize: fontSize.sm,
  fontWeight: fontWeight.medium,
  color: vars.color.gray500,
})
