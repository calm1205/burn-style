import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const row = style({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "0.375rem",
  padding: "0.5rem 0",
})

export const chip = style({
  border: "none",
  borderRadius: "0.75rem",
  backgroundColor: "color-mix(in srgb, var(--color-primary) 10%, transparent)",
  padding: "0.25rem 0.625rem",
  fontSize: fontSize.xs,
  fontWeight: 600,
  color: "var(--color-primary)",
})

export const clear = style({
  border: "none",
  background: "transparent",
  padding: "0.25rem 0.375rem",
  fontSize: fontSize.xs,
  color: "var(--color-gray-400)",
})
