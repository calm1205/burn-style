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

export const bar = style({
  display: "flex",
  flexShrink: 0,
  alignItems: "center",
  padding: "0.5rem 1.25rem 0",
})

export const back = style({
  marginLeft: "-0.25rem",
  border: "none",
  background: "transparent",
  padding: "0.25rem",
  color: "var(--color-gray-500)",
  selectors: {
    "&:hover": { color: "var(--color-gray-700)" },
    ".dark &": { color: "var(--color-gray-400)" },
    ".dark &:hover": { color: "var(--color-gray-200)" },
  },
})

export const icon = style({ width: "1rem", height: "1rem" })

export const error = style({
  margin: "0 1.25rem",
  flexShrink: 0,
  paddingBottom: "0.25rem",
  fontSize: fontSize.sm,
  color: "#dc2626",
  selectors: { ".dark &": { color: "#f87171" } },
})

export const scroll = style({ flex: 1, overflowY: "auto" })
