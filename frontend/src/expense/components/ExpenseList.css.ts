import { style } from "@vanilla-extract/css"

export const totalRow = style({
  display: "flex",
  flexShrink: 0,
  alignItems: "center",
  paddingTop: "0.5rem",
})

export const total = style({
  fontSize: "1.5rem",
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
