import { style } from "@vanilla-extract/css"

export const error = style({
  padding: "0 0.5rem",
  fontSize: "0.875rem",
  color: "#dc2626",
  selectors: { ".dark &": { color: "#f87171" } },
})

export const success = style({
  padding: "0 0.5rem",
  fontSize: "0.875rem",
  color: "#16a34a",
  selectors: { ".dark &": { color: "#4ade80" } },
})
