import { style } from "@vanilla-extract/css"

import { vars, space } from "@/shared/ui/theme.css"

export const dialog = style({
  margin: 0,
  height: "100%",
  maxHeight: "none",
  width: "100%",
  maxWidth: "none",
  backgroundColor: vars.color.gray50,
  color: vars.color.gray900,
  selectors: {
    "&::backdrop": { backgroundColor: "rgb(0 0 0 / 0.3)" },
    ".dark &": {
      backgroundColor: vars.color.gray900,
      color: vars.color.gray100,
    },
  },
})

export const column = style({ display: "flex", height: "100%", flexDirection: "column" })

export const body = style({
  display: "flex",
  flex: 1,
  flexDirection: "column",
  gap: `${space["2xl"]}`,
  overflowY: "auto",
  padding: `${space.xl} ${space.xl} ${space["6xl"]}`,
})

export const footer = style({ flexShrink: 0, padding: `${space.sm} ${space.xl} ${space["3xl"]}` })
