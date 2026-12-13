import { style, styleVariants } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

const base = style({
  position: "relative",
  display: "flex",
  width: "2.5rem",
  height: "2.5rem",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "0.75rem",
  border: "1px solid",
})

export const button = styleVariants({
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
      color: vars.color.gray500,
      selectors: {
        ".dark &": {
          borderColor: vars.color.gray700,
          backgroundColor: vars.color.gray800,
          color: vars.color.gray400,
        },
      },
    },
  ],
})

export const icon = style({ width: "1rem", height: "1rem" })

export const badge = style({
  position: "absolute",
  top: `calc(${space.sm} * -1)`,
  right: `calc(${space.sm} * -1)`,
  display: "flex",
  width: "1rem",
  height: "1rem",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "9999px",
  backgroundColor: vars.color.primary,
  fontSize: fontSize.xs,
  fontWeight: fontWeight.bold,
  color: "white",
  boxShadow: `0 0 0 2px ${vars.color.gray50}`,
  selectors: { ".dark &": { boxShadow: `0 0 0 2px ${vars.color.gray900}` } },
})
