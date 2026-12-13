import { style } from "@vanilla-extract/css"

import { fontSize, media, vars, space } from "@/shared/ui/theme.css"

export const shell = style({
  display: "flex",
  height: "100vh",
  backgroundColor: vars.color.gray50,
  color: vars.color.gray900,
  selectors: {
    ".dark &": {
      backgroundColor: vars.color.gray900,
      color: vars.color.gray100,
    },
  },
})

export const mainColumn = style({
  display: "flex",
  flex: 1,
  flexDirection: "column",
  overflow: "hidden",
})

export const main = style({
  flex: 1,
  overflowY: "auto",
  paddingTop: `calc(env(safe-area-inset-top) + ${space.sm})`,
  paddingBottom: `calc(env(safe-area-inset-bottom) + ${space["5xl"]})`,
  "@media": {
    [media.md]: {
      paddingTop: `${space["2xl"]}`,
      paddingBottom: 0,
    },
  },
})

export const focusShim = style({
  position: "fixed",
  top: 0,
  left: 0,
  zIndex: 50,
  height: "1px",
  width: "1px",
  fontSize: fontSize.md,
  opacity: 0.01,
})
