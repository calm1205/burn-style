import { style } from "@vanilla-extract/css"

import { fontSize, vars, space } from "@/shared/ui/theme.css"

export const range = style({ display: "flex", alignItems: "center", gap: `${space.sm}` })

export const box = style({
  display: "flex",
  minWidth: 0,
  flex: 1,
  alignItems: "center",
  gap: `${space.xs}`,
  borderRadius: "0.75rem",
  border: `1px solid ${vars.color.gray200}`,
  backgroundColor: "white",
  padding: `${space.md} ${space.md}`,
  fontSize: fontSize.sm,
  selectors: {
    ".dark &": {
      borderColor: vars.color.gray700,
      backgroundColor: vars.color.gray800,
    },
  },
})

export const muted = style({ color: vars.color.gray400 })

export const input = style({
  width: "100%",
  background: "transparent",
  outline: "none",
  selectors: { ".dark &": { color: vars.color.gray100 } },
})
