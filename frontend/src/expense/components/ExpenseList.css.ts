import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const totalRow = style({
  display: "flex",
  flexShrink: 0,
  alignItems: "center",
  paddingTop: "0.5rem",
})

export const total = style({
  fontSize: fontSize.xl,
  fontWeight: 700,
  fontVariantNumeric: "tabular-nums",
})

export const toolbar = style({
  display: "flex",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "space-between",
  gap: "0.5rem",
})
