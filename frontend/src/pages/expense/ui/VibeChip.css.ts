import { style, styleVariants } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

const base = style({
  minHeight: "2.75rem",
  borderRadius: "0.75rem",
  border: "1px solid",
  padding: `${space.md}`,
  textAlign: "center",
  fontSize: fontSize.sm,
  fontWeight: fontWeight.semibold,
  transitionProperty: "color, background-color, border-color",
  transitionDuration: "150ms",
  transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
})

export const state = styleVariants({
  on: [
    base,
    {
      borderColor: vars.color.primary,
      backgroundColor: vars.color.primary,
      color: "white",
    },
  ],
  off: [
    base,
    {
      borderColor: vars.color.gray200,
      backgroundColor: "white",
      color: vars.color.gray600,
      selectors: {
        ".dark &": {
          borderColor: vars.color.gray700,
          backgroundColor: vars.color.gray800,
          color: vars.color.gray300,
        },
      },
    },
  ],
})
