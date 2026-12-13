import { style } from "@vanilla-extract/css"

import { space } from "@/shared/ui/theme.css"

export const root = style({
  display: "flex",
  minHeight: "100%",
  flexDirection: "column",
  justifyContent: "center",
  padding: `${space["3xl"]} 0`,
})
