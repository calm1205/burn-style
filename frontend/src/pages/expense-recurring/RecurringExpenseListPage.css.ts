import { style } from "@vanilla-extract/css"

import { fontSize, space } from "@/shared/ui/theme.css"

export const page = style({
  margin: "0 auto",
  display: "flex",
  maxWidth: "42rem",
  flexDirection: "column",
  gap: `${space["2xl"]}`,
  padding: `0 ${space["2xl"]} ${space["2xl"]}`,
})

export const error = style({
  fontSize: fontSize.sm,
  color: "#dc2626",
  selectors: { ".dark &": { color: "#f87171" } },
})
