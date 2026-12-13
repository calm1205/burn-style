import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const page = style({
  margin: "0 auto",
  display: "flex",
  height: "100%",
  maxWidth: "42rem",
  flexDirection: "column",
  overflow: "hidden",
})

export const header = style({ flexShrink: 0, padding: "0.75rem 1rem 0.5rem" })

export const title = style({ fontSize: fontSize.md, fontWeight: 600 })

export const error = style({
  margin: "0 1.25rem",
  flexShrink: 0,
  paddingBottom: "0.5rem",
  fontSize: fontSize.sm,
  color: "#dc2626",
  selectors: { ".dark &": { color: "#f87171" } },
})
