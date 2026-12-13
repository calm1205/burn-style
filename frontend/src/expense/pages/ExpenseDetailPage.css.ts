import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const form = style({
  margin: "0 auto",
  display: "flex",
  height: "100%",
  maxWidth: "42rem",
  flexDirection: "column",
  overflow: "hidden",
})

export const dateRow = style({
  display: "flex",
  flexShrink: 0,
  justifyContent: "flex-end",
  padding: "0.5rem 1.25rem 0",
})

export const error = style({
  margin: "0 1.25rem",
  flexShrink: 0,
  paddingBottom: "0.25rem",
  fontSize: fontSize.sm,
  color: "#dc2626",
  selectors: { ".dark &": { color: "#f87171" } },
})

export const scroll = style({ flex: 1, overflowY: "auto" })

export const footer = style({ flexShrink: 0, padding: "0.5rem 1.25rem 0.75rem" })
