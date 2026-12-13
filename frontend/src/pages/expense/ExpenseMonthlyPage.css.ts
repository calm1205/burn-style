import { style } from "@vanilla-extract/css"

import { space } from "@/shared/ui/theme.css"

export const page = style({
  margin: "0 auto",
  display: "flex",
  height: "100%",
  maxWidth: "42rem",
  flexDirection: "column",
  overflow: "hidden",
  padding: `0 ${space.xl}`,
})
