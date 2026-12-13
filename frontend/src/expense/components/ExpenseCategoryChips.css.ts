import { style, styleVariants } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const section = style({ padding: "1.25rem 1.25rem 0" })

export const label = style({
  marginBottom: "0.5rem",
  fontSize: fontSize.xs,
  fontWeight: 700,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "var(--color-gray-400)",
  selectors: { ".dark &": { color: "var(--color-gray-500)" } },
})

export const wrap = style({ display: "flex", flexWrap: "wrap", gap: "0.5rem" })

const chipBase = style({
  display: "flex",
  alignItems: "center",
  gap: "0.375rem",
  borderRadius: "0.75rem",
  border: "1px solid",
  padding: "0.5rem 0.75rem",
  fontSize: fontSize.xs,
  fontWeight: 600,
})

export const chip = styleVariants({
  on: [
    chipBase,
    {
      borderColor: "var(--color-primary)",
      backgroundColor: "var(--color-primary)",
      color: "white",
    },
  ],
  off: [
    chipBase,
    {
      borderColor: "var(--color-gray-200)",
      backgroundColor: "white",
      color: "var(--color-gray-700)",
      selectors: {
        ".dark &": {
          borderColor: "var(--color-gray-700)",
          backgroundColor: "var(--color-gray-800)",
          color: "var(--color-gray-200)",
        },
      },
    },
  ],
})

export const add = style({
  display: "flex",
  alignItems: "center",
  borderRadius: "0.75rem",
  border: "1px dashed var(--color-gray-300)",
  background: "transparent",
  padding: "0.5rem 0.75rem",
  fontSize: fontSize.xs,
  fontWeight: 600,
  color: "var(--color-gray-500)",
  selectors: {
    ".dark &": { borderColor: "var(--color-gray-700)", color: "var(--color-gray-400)" },
  },
})
