import { style, styleVariants } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const card = style({
  overflow: "hidden",
  borderRadius: "1rem",
  border: "1px solid var(--color-gray-200)",
  backgroundColor: "white",
  padding: "1rem",
  selectors: {
    ".dark &": {
      borderColor: "var(--color-gray-700)",
      backgroundColor: "var(--color-gray-800)",
    },
  },
})

export const row = style({ display: "flex", gap: "0.5rem" })

const base = style({
  flex: 1,
  border: "none",
  borderRadius: "0.75rem",
  padding: "0.5rem 0",
  fontSize: fontSize.sm,
  transitionProperty: "color, background-color, border-color",
  transitionDuration: "150ms",
  transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
})

export const mode = styleVariants({
  on: [base, { backgroundColor: "var(--color-primary)", color: "white" }],
  off: [
    base,
    {
      backgroundColor: "var(--color-gray-50)",
      color: "var(--color-gray-500)",
      selectors: {
        "&:hover": { backgroundColor: "var(--color-gray-100)" },
        ".dark &": { backgroundColor: "var(--color-gray-700)", color: "var(--color-gray-400)" },
        ".dark &:hover": { backgroundColor: "var(--color-gray-600)" },
      },
    },
  ],
})
