import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const card = style({ padding: "1.5rem" })

export const caption = style({
  fontSize: fontSize.xs,
  color: "var(--color-gray-500)",
  selectors: { ".dark &": { color: "var(--color-gray-400)" } },
})

export const total = style({
  marginTop: "0.25rem",
  fontSize: fontSize.displaySm,
  fontWeight: 300,
  letterSpacing: "-0.025em",
})
