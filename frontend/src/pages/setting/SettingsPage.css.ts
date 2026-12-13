import { style } from "@vanilla-extract/css"

import { space } from "@/shared/ui/theme.css"

export const page = style({
  margin: "0 auto",
  display: "flex",
  maxWidth: "42rem",
  flexDirection: "column",
  gap: `${space.xl}`,
  padding: `0 ${space.lg} ${space["2xl"]}`,
})
