import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const section = style({
  flex: 1,
  overflowY: "auto",
  padding: `0 ${space.lg} ${space["2xl"]}`,
})

export const empty = style({
  padding: `${space["3xl"]} 0`,
  textAlign: "center",
  fontSize: fontSize.sm,
  color: vars.color.gray400,
  selectors: { ".dark &": { color: vars.color.gray500 } },
})

export const add = style({
  marginTop: `${space.md}`,
  display: "flex",
  width: "100%",
  alignItems: "center",
  justifyContent: "center",
  gap: `${space.xs}`,
  borderRadius: "1rem",
  border: `1px dashed ${vars.color.gray300}`,
  backgroundColor: "white",
  padding: `${space.lg} 0`,
  fontSize: fontSize.sm,
  fontWeight: fontWeight.semibold,
  color: vars.color.primary,
  selectors: {
    ".dark &": {
      borderColor: vars.color.gray700,
      backgroundColor: vars.color.gray800,
    },
  },
})

export const icon = style({ width: "1rem", height: "1rem" })
