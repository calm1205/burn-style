import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const row = style({
  display: "flex",
  alignItems: "baseline",
  justifyContent: "center",
  padding: `${space["2xl"]} ${space.xl} 0`,
})

export const yen = style({
  fontSize: fontSize.lg,
  fontWeight: fontWeight.medium,
  color: vars.color.gray500,
  selectors: { ".dark &": { color: vars.color.gray400 } },
})

export const input = style({
  width: "fit-content",
  minWidth: "1ch",
  maxWidth: "100%",
  flex: "0 1 auto",
  padding: "0 0.12em 0 0",
  background: "transparent",
  fontSize: fontSize["4xl"],
  fontWeight: fontWeight.bold,
  letterSpacing: "-0.05em",
  fontVariantNumeric: "tabular-nums",
  outline: "none",
  fieldSizing: "content",
  selectors: {
    "&::placeholder": { color: vars.color.gray300 },
    ".dark &": { color: vars.color.gray100 },
    ".dark &::placeholder": { color: vars.color.gray600 },
  },
})
