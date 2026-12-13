import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const stack = style({
  display: "flex",
  flexDirection: "column",
  padding: `${space["2xl"]} 0`,
})

export const block = style({ padding: `0 ${space.xl}` })

export const blockSpaced = style({ padding: `${space.xl} ${space.xl} 0` })

export const label = style({
  fontSize: fontSize.xs,
  fontWeight: fontWeight.bold,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: vars.color.gray400,
  selectors: { ".dark &": { color: vars.color.gray500 } },
})

export const titleInput = style({
  marginTop: `${space.xs}`,
  width: "100%",
  background: "transparent",
  fontSize: fontSize.xl,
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

export const amountRow = style({
  marginTop: `${space.xs}`,
  display: "flex",
  alignItems: "baseline",
  gap: `${space.xs}`,
})

export const yen = style({
  fontSize: fontSize.lg,
  fontWeight: fontWeight.medium,
  color: vars.color.gray500,
  selectors: { ".dark &": { color: vars.color.gray400 } },
})

export const amountInput = style({
  flex: 1,
  background: "transparent",
  fontSize: fontSize.xl,
  fontWeight: fontWeight.bold,
  letterSpacing: "-0.05em",
  fontVariantNumeric: "tabular-nums",
  outline: "none",
  selectors: {
    "&::placeholder": { color: vars.color.gray300 },
    ".dark &": { color: vars.color.gray100 },
    ".dark &::placeholder": { color: vars.color.gray600 },
  },
})

export const dateInput = style({
  marginTop: `${space.xs}`,
  width: "100%",
  cursor: "pointer",
  background: "transparent",
  fontSize: fontSize.md,
  fontWeight: fontWeight.medium,
  fontVariantNumeric: "tabular-nums",
  outline: "none",
  selectors: { ".dark &": { color: vars.color.gray100 } },
})
