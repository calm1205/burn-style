import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const wrap = style({ padding: "0.75rem 1.25rem 0" })

export const input = style({
  width: "100%",
  background: "transparent",
  fontSize: fontSize.md,
  fontWeight: 700,
  letterSpacing: "-0.025em",
  outline: "none",
  selectors: {
    "&::placeholder": { color: "var(--color-gray-300)" },
    ".dark &": { color: "var(--color-gray-100)" },
    ".dark &::placeholder": { color: "var(--color-gray-600)" },
  },
})

export const rule = style({
  marginTop: "0.5rem",
  height: "1px",
  backgroundColor: "var(--color-gray-200)",
  selectors: { ".dark &": { backgroundColor: "var(--color-gray-700)" } },
})
