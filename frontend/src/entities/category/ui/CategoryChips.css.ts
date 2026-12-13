import { style, styleVariants } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const section = style({ padding: `${space.xl} ${space.xl} 0` })

export const label = style({
  marginBottom: `${space.sm}`,
  fontSize: fontSize.xs,
  fontWeight: fontWeight.bold,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: vars.color.gray400,
  selectors: { ".dark &": { color: vars.color.gray500 } },
})

export const wrap = style({ display: "flex", flexWrap: "wrap", gap: `${space.sm}` })

const chipBase = style({
  display: "flex",
  alignItems: "center",
  gap: `${space.sm}`,
  borderRadius: "0.75rem",
  border: "1px solid",
  padding: `${space.sm} ${space.md}`,
  fontSize: fontSize.xs,
  fontWeight: fontWeight.semibold,
})

export const chip = styleVariants({
  on: [
    chipBase,
    {
      borderColor: vars.color.primary,
      backgroundColor: vars.color.primary,
      color: "white",
    },
  ],
  off: [
    chipBase,
    {
      borderColor: vars.color.gray200,
      backgroundColor: "white",
      color: vars.color.gray700,
      selectors: {
        ".dark &": {
          borderColor: vars.color.gray700,
          backgroundColor: vars.color.gray800,
          color: vars.color.gray200,
        },
      },
    },
  ],
})

export const add = style({
  display: "flex",
  alignItems: "center",
  borderRadius: "0.75rem",
  border: `1px dashed ${vars.color.gray300}`,
  background: "transparent",
  padding: `${space.sm} ${space.md}`,
  fontSize: fontSize.xs,
  fontWeight: fontWeight.semibold,
  color: vars.color.gray500,
  selectors: {
    ".dark &": { borderColor: vars.color.gray700, color: vars.color.gray400 },
  },
})
