import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const row = style({
  display: "flex",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "space-between",
  paddingTop: "0.5rem",
})

export const button = style({
  display: "flex",
  width: "1.75rem",
  height: "1.75rem",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "9999px",
  border: "none",
  background: "transparent",
  color: "var(--color-gray-500)",
  selectors: { ".dark &": { color: "var(--color-gray-400)" } },
})

export const icon = style({ width: "1rem", height: "1rem" })

export const label = style({
  fontSize: fontSize.xs,
  fontWeight: 700,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "var(--color-gray-600)",
  selectors: { ".dark &": { color: "#d1d5db" } },
})
