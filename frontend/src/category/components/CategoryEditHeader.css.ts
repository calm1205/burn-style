import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const bar = style({
  display: "flex",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "space-between",
  padding: "0.75rem 1rem 0.5rem",
})

export const textButton = style({
  border: "none",
  background: "transparent",
  padding: 0,
  fontSize: fontSize.sm,
  fontWeight: 500,
  color: "var(--color-primary)",
})

export const title = style({ fontSize: fontSize.md, fontWeight: 600 })

export const save = style({
  border: "none",
  background: "transparent",
  padding: 0,
  fontSize: fontSize.sm,
  fontWeight: 700,
  color: "var(--color-primary)",
  selectors: {
    "&:disabled": { color: "var(--color-gray-300)" },
    ".dark &:disabled": { color: "var(--color-gray-600)" },
  },
})
