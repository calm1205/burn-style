import { style, styleVariants } from "@vanilla-extract/css"

import { fontSize, vars, space } from "@/shared/ui/theme.css"

export const card = style({
  overflow: "hidden",
  borderRadius: "1rem",
  border: `1px solid ${vars.color.gray200}`,
  backgroundColor: "white",
  padding: `${space.lg}`,
  selectors: {
    ".dark &": {
      borderColor: vars.color.gray700,
      backgroundColor: vars.color.gray800,
    },
  },
})

export const row = style({ display: "flex", gap: `${space.sm}` })

const base = style({
  flex: 1,
  border: "none",
  borderRadius: "0.75rem",
  padding: `${space.sm} 0`,
  fontSize: fontSize.sm,
  transitionProperty: "color, background-color, border-color",
  transitionDuration: "150ms",
  transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
})

export const mode = styleVariants({
  on: [base, { backgroundColor: vars.color.primary, color: "white" }],
  off: [
    base,
    {
      backgroundColor: vars.color.gray50,
      color: vars.color.gray500,
      selectors: {
        "&:hover": { backgroundColor: vars.color.gray100 },
        ".dark &": { backgroundColor: vars.color.gray700, color: vars.color.gray400 },
        ".dark &:hover": { backgroundColor: vars.color.gray600 },
      },
    },
  ],
})
