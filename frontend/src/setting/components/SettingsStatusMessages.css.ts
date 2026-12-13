import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const error = style({
  padding: "0 0.5rem",
  fontSize: fontSize.sm,
  color: "#dc2626",
  selectors: { ".dark &": { color: "#f87171" } },
})

export const success = style({
  padding: "0 0.5rem",
  fontSize: fontSize.sm,
  color: "#16a34a",
  selectors: { ".dark &": { color: "#4ade80" } },
})
