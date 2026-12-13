import { globalStyle, style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const card = style({
  overflow: "hidden",
  borderRadius: "1rem",
  backgroundColor: "white",
  boxShadow: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  selectors: { ".dark &": { backgroundColor: vars.color.gray800 } },
})

export const list = style({})

globalStyle(`${list} > * + *`, {
  borderTop: `1px solid ${vars.color.gray100}`,
})

globalStyle(`.dark ${list} > * + *`, {
  borderTopColor: vars.color.gray700,
})

export const row = style({
  display: "flex",
  width: "100%",
  alignItems: "center",
  gap: `${space.md}`,
  border: "none",
  backgroundColor: "transparent",
  padding: `${space.lg} ${space.xl}`,
  textAlign: "left",
  selectors: {
    "&:hover": { backgroundColor: vars.color.gray50 },
    ".dark &:hover": { backgroundColor: vars.color.gray700 },
  },
})

export const plus = style({
  display: "flex",
  width: "1.5rem",
  height: "1.5rem",
  alignItems: "center",
  justifyContent: "center",
  color: vars.color.primary,
})

export const icon = style({ width: "1rem", height: "1rem" })

export const addLabel = style({
  flex: 1,
  fontSize: fontSize.sm,
  fontWeight: fontWeight.medium,
  color: vars.color.primary,
})

export const body = style({ display: "flex", flex: 1, flexDirection: "column" })

export const title = style({
  display: "flex",
  alignItems: "center",
  gap: `${space.sm}`,
  fontSize: fontSize.sm,
  fontWeight: fontWeight.medium,
})

export const next = style({
  marginTop: `${space.xs}`,
  fontSize: fontSize.xs,
  color: vars.color.gray500,
  selectors: { ".dark &": { color: vars.color.gray400 } },
})

export const amountWrap = style({
  display: "flex",
  alignItems: "baseline",
  gap: `${space.xs}`,
  whiteSpace: "nowrap",
})

export const amount = style({ fontSize: fontSize.sm, fontWeight: fontWeight.medium })

export const period = style({
  fontSize: fontSize.xs,
  color: vars.color.gray400,
  selectors: { ".dark &": { color: vars.color.gray500 } },
})
