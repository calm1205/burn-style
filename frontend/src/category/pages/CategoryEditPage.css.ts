import { style } from "@vanilla-extract/css"

export const page = style({
  margin: "0 auto",
  display: "flex",
  height: "100%",
  maxWidth: "42rem",
  flexDirection: "column",
  overflow: "hidden",
})

export const error = style({
  flexShrink: 0,
  padding: "0 1.25rem 0.5rem",
  fontSize: "0.875rem",
  color: "#dc2626",
  selectors: { ".dark &": { color: "#f87171" } },
})
