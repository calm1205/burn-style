import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const row = style({
  display: "flex",
  flexShrink: 0,
  gap: `${space.sm}`,
  paddingTop: `${space.sm}`,
})

export const chip = style({
  borderRadius: "9999px",
  padding: `${space.xs} ${space.md}`,
  fontSize: fontSize.xs,
  fontWeight: fontWeight.semibold,
  background: "transparent",
})

export const on = style({
  border: "none",
  backgroundColor: vars.color.primary,
  color: "white",
})

export const off = style({
  border: `1px solid ${vars.color.gray200}`,
  color: vars.color.gray500,
  selectors: {
    ".dark &": { borderColor: vars.color.gray700, color: vars.color.gray400 },
  },
})
