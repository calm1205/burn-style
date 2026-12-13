import { style, styleVariants } from "@vanilla-extract/css"

import { heading } from "../../common/styles/controls.css"
import { fontSize } from "../../common/styles/theme.css"

export const label = style([heading, { marginTop: "1.5rem", marginBottom: "0.5rem" }])

export const input = style({
  width: "100%",
  borderRadius: "0.75rem",
  border: "1px solid var(--color-gray-200)",
  backgroundColor: "white",
  padding: "0.75rem 0.875rem",
  textAlign: "center",
  fontSize: fontSize.lg,
  outline: "none",
  selectors: {
    "&:focus": {
      boxShadow: "0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent)",
    },
    ".dark &": {
      borderColor: "var(--color-gray-700)",
      backgroundColor: "var(--color-gray-800)",
      color: "var(--color-gray-100)",
    },
  },
})

export const hint = style({
  margin: "0.75rem 0 0.625rem",
  fontSize: fontSize.xs,
  color: "var(--color-gray-400)",
  selectors: { ".dark &": { color: "var(--color-gray-500)" } },
})

export const grid = style({
  display: "grid",
  gridTemplateColumns: "repeat(8, minmax(0, 1fr))",
  gap: "0.375rem",
})

const cellBase = style({
  display: "flex",
  aspectRatio: "1",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "0.5rem",
  border: "1px solid",
  fontSize: fontSize.md,
})

export const cell = styleVariants({
  on: [
    cellBase,
    {
      borderColor: "var(--color-gray-900)",
      backgroundColor: "var(--color-gray-100)",
      selectors: {
        ".dark &": {
          borderColor: "var(--color-gray-100)",
          backgroundColor: "var(--color-gray-700)",
        },
      },
    },
  ],
  off: [
    cellBase,
    {
      borderColor: "var(--color-gray-200)",
      backgroundColor: "white",
      selectors: {
        ".dark &": {
          borderColor: "var(--color-gray-700)",
          backgroundColor: "var(--color-gray-800)",
        },
      },
    },
  ],
})
