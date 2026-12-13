import { style } from "@vanilla-extract/css"

import { fontSize, vars, space } from "@/shared/ui/theme.css"

export const field = style({ display: "flex", flexDirection: "column", gap: `${space.xs}` })

export const label = style({
  fontSize: fontSize.xs,
  color: vars.color.gray500,
  selectors: { ".dark &": { color: vars.color.gray400 } },
})

export const wrap = style({ position: "relative" })

export const input = style({
  width: "100%",
  border: "none",
  borderBottom: `1px solid ${vars.color.gray300}`,
  background: "transparent",
  padding: `${space.md} ${space.xs}`,
  outline: "none",
  selectors: {
    "&:focus": { borderBottomColor: vars.color.primary },
    "&:disabled": { opacity: 0.5 },
    ".dark &": { borderBottomColor: vars.color.gray600, color: vars.color.gray100 },
  },
})

export const inputWithClear = style({ paddingRight: `${space["3xl"]}` })

export const clear = style({
  position: "absolute",
  top: "50%",
  right: `${space.xs}`,
  transform: "translateY(-50%)",
  padding: `${space.xs}`,
  color: vars.color.gray400,
  background: "transparent",
  border: "none",
  selectors: {
    "&:hover": { color: vars.color.gray600 },
    ".dark &": { color: vars.color.gray500 },
    ".dark &:hover": { color: "#d1d5db" },
  },
})

export const clearIcon = style({ width: "0.875rem", height: "0.875rem" })
