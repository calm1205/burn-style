import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const headingRow = style({
  marginBottom: `${space.sm}`,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
})

export const heading = style({
  fontSize: fontSize.xs,
  fontWeight: fontWeight.bold,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: vars.color.gray500,
  selectors: { ".dark &": { color: vars.color.gray400 } },
})

export const clear = style({
  border: "none",
  background: "transparent",
  padding: 0,
  fontSize: fontSize.xs,
  color: vars.color.gray400,
})

export const wrap = style({ display: "flex", flexWrap: "wrap", gap: `${space.sm}` })

export const pill = style({
  display: "inline-flex",
  alignItems: "center",
  gap: `${space.sm}`,
  borderRadius: "9999px",
  border: "1px solid transparent",
  padding: `${space.sm} ${space.md}`,
  fontSize: fontSize.xs,
  fontWeight: fontWeight.semibold,
  background: "transparent",
})

export const pillOn = style({
  borderColor: vars.color.primary,
  backgroundColor: vars.color.primary,
  color: "white",
})

export const pillOff = style({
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
})

export const field = style({
  minWidth: 0,
  flex: 1,
  borderRadius: "0.75rem",
  border: `1px solid ${vars.color.gray200}`,
  backgroundColor: "white",
  padding: `${space.md} ${space.md}`,
  fontSize: fontSize.sm,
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

export const error = style({
  marginTop: `${space.lg}`,
  fontSize: fontSize.sm,
  color: "#dc2626",
  selectors: { ".dark &": { color: "#f87171" } },
})
