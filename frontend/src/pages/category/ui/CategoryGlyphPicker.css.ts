import { style, styleVariants } from "@vanilla-extract/css"

import { heading } from "@/shared/ui/controls.css"
import { fontSize, vars, space } from "@/shared/ui/theme.css"

export const label = style([heading, { marginTop: `${space["2xl"]}`, marginBottom: `${space.sm}` }])

export const input = style({
  width: "100%",
  borderRadius: "0.75rem",
  border: `1px solid ${vars.color.gray200}`,
  backgroundColor: "white",
  padding: `${space.md} ${space.lg}`,
  textAlign: "center",
  fontSize: fontSize.lg,
  outline: "none",
  selectors: {
    "&:focus": {
      boxShadow: `0 0 0 2px color-mix(in srgb, ${vars.color.primary} 20%, transparent)`,
    },
    ".dark &": {
      borderColor: vars.color.gray700,
      backgroundColor: vars.color.gray800,
      color: vars.color.gray100,
    },
  },
})

export const hint = style({
  margin: `${space.md} 0 ${space.md}`,
  fontSize: fontSize.xs,
  color: vars.color.gray400,
  selectors: { ".dark &": { color: vars.color.gray500 } },
})

export const grid = style({
  display: "grid",
  gridTemplateColumns: "repeat(8, minmax(0, 1fr))",
  gap: `${space.sm}`,
})

const cellBase = style({
  display: "flex",
  aspectRatio: "1",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "0.5rem",
  border: "1px solid",
  fontSize: fontSize.md,
})

export const cell = styleVariants({
  on: [
    cellBase,
    {
      borderColor: vars.color.gray900,
      backgroundColor: vars.color.gray100,
      selectors: {
        ".dark &": {
          borderColor: vars.color.gray100,
          backgroundColor: vars.color.gray700,
        },
      },
    },
  ],
  off: [
    cellBase,
    {
      borderColor: vars.color.gray200,
      backgroundColor: "white",
      selectors: {
        ".dark &": {
          borderColor: vars.color.gray700,
          backgroundColor: vars.color.gray800,
        },
      },
    },
  ],
})
