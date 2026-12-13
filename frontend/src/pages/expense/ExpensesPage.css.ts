import { style } from "@vanilla-extract/css"

import { fontSize, space } from "@/shared/ui/theme.css"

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
  padding: `${space.sm} ${space.xl} 0`,
})

export const error = style({
  margin: `0 ${space.xl}`,
  flexShrink: 0,
  paddingBottom: `${space.xs}`,
  fontSize: fontSize.sm,
  color: "#dc2626",
  selectors: { ".dark &": { color: "#f87171" } },
})

export const scroll = style({ flex: 1, overflowY: "auto" })

export const footer = style({ flexShrink: 0, padding: `${space.sm} ${space.xl} ${space["3xl"]}` })
