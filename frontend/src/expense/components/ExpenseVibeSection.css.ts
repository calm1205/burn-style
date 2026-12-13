import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const section = style({
  display: "flex",
  flexDirection: "column",
  gap: "0.5rem",
  padding: "1.25rem 1.25rem 0",
})

export const label = style({
  fontSize: fontSize.xs,
  fontWeight: 700,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "var(--color-gray-400)",
  selectors: { ".dark &": { color: "var(--color-gray-500)" } },
})
