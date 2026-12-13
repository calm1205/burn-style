import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const wrap = style({ padding: `${space.md} ${space.xl} 0` })

export const input = style({
  width: "100%",
  background: "transparent",
  fontSize: fontSize.md,
  fontWeight: fontWeight.bold,
  letterSpacing: "-0.025em",
  outline: "none",
  selectors: {
    "&::placeholder": { color: vars.color.gray300 },
    ".dark &": { color: vars.color.gray100 },
    ".dark &::placeholder": { color: vars.color.gray600 },
  },
})

export const rule = style({
  marginTop: `${space.sm}`,
  height: "1px",
  backgroundColor: vars.color.gray200,
  selectors: { ".dark &": { backgroundColor: vars.color.gray700 } },
})
