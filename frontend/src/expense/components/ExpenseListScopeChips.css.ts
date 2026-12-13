import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const row = style({
  display: "flex",
  flexShrink: 0,
  gap: "0.375rem",
  paddingTop: "0.5rem",
})

export const chip = style({
  borderRadius: "9999px",
  padding: "0.25rem 0.75rem",
  fontSize: fontSize.xs,
  fontWeight: 600,
  background: "transparent",
})

export const on = style({
  border: "none",
  backgroundColor: "var(--color-primary)",
  color: "white",
})

export const off = style({
  border: "1px solid var(--color-gray-200)",
  color: "var(--color-gray-500)",
  selectors: {
    ".dark &": { borderColor: "var(--color-gray-700)", color: "var(--color-gray-400)" },
  },
})
