import { style } from "@vanilla-extract/css"

import { fontSize, space, fontWeight } from "@/shared/ui/theme.css"

export const page = style({
  margin: "0 auto",
  display: "flex",
  height: "100%",
  maxWidth: "42rem",
  flexDirection: "column",
  overflow: "hidden",
})

export const header = style({ flexShrink: 0, padding: `${space.md} ${space.lg} ${space.sm}` })

export const title = style({ fontSize: fontSize.md, fontWeight: fontWeight.semibold })

export const error = style({
  margin: `0 ${space.xl}`,
  flexShrink: 0,
  paddingBottom: `${space.sm}`,
  fontSize: fontSize.sm,
  color: "#dc2626",
  selectors: { ".dark &": { color: "#f87171" } },
})
