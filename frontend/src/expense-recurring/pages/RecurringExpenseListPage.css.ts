import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const page = style({
  margin: "0 auto",
  display: "flex",
  maxWidth: "42rem",
  flexDirection: "column",
  gap: "1.5rem",
  padding: "0 1.5rem 1.5rem",
})

export const error = style({
  fontSize: fontSize.sm,
  color: "#dc2626",
  selectors: { ".dark &": { color: "#f87171" } },
})
