import { style } from "@vanilla-extract/css"

import { fontSize, vars, fontWeight } from "@/shared/ui/theme.css"

export const input = style({
  cursor: "pointer",
  background: "transparent",
  fontSize: fontSize.xs,
  fontWeight: fontWeight.medium,
  color: vars.color.gray400,
  fontVariantNumeric: "tabular-nums",
  outline: "none",
  selectors: {
    "&::-webkit-calendar-picker-indicator": { display: "none" },
    ".dark &": { color: vars.color.gray500 },
  },
})
