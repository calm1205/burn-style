import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const bar = style({
  display: "flex",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "space-between",
  borderBottom: "1px solid var(--color-gray-100)",
  padding: "0.75rem 1rem",
  selectors: { ".dark &": { borderBottomColor: "var(--color-gray-700)" } },
})

export const cancel = style({
  border: "none",
  background: "transparent",
  padding: 0,
  fontSize: fontSize.sm,
  fontWeight: 500,
  color: "var(--color-primary)",
})

export const title = style({ fontSize: fontSize.sm, fontWeight: 600 })

export const reset = style({
  border: "none",
  background: "transparent",
  padding: 0,
  fontSize: fontSize.sm,
  fontWeight: 500,
  color: "var(--color-gray-500)",
})
