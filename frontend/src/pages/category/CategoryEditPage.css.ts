import { style } from "@vanilla-extract/css"

import { fontSize, space } from "@/shared/ui/theme.css"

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
  padding: `0 ${space.xl} ${space.sm}`,
  fontSize: fontSize.sm,
  color: "#dc2626",
  selectors: { ".dark &": { color: "#f87171" } },
})
