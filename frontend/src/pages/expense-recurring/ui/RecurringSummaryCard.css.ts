import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const card = style({ padding: `${space["2xl"]}` })

export const caption = style({
  fontSize: fontSize.xs,
  color: vars.color.gray500,
  selectors: { ".dark &": { color: vars.color.gray400 } },
})

export const total = style({
  marginTop: `${space.xs}`,
  fontSize: fontSize["2xl"],
  fontWeight: fontWeight.light,
  letterSpacing: "-0.025em",
})
