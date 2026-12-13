import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const row = style({
  display: "flex",
  alignItems: "center",
  gap: `${space.md}`,
  backgroundColor: "white",
  padding: `${space.md} ${space.lg}`,
  selectors: { ".dark &": { backgroundColor: vars.color.gray800 } },
})

export const moves = style({ display: "flex", flexDirection: "column" })

export const move = style({
  border: "none",
  background: "transparent",
  padding: `${space.xs}`,
  color: vars.color.gray400,
  selectors: {
    "&:disabled": { color: vars.color.gray200 },
    ".dark &": { color: vars.color.gray500 },
    ".dark &:disabled": { color: vars.color.gray700 },
  },
})

export const icon = style({ width: "1rem", height: "1rem" })

export const main = style({
  display: "flex",
  minWidth: 0,
  flex: 1,
  alignItems: "center",
  gap: `${space.md}`,
  border: "none",
  background: "transparent",
  padding: 0,
  textAlign: "left",
})

export const glyph = style({
  display: "flex",
  width: "2.25rem",
  height: "2.25rem",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "0.75rem",
  backgroundColor: vars.color.gray100,
  fontSize: fontSize.md,
  fontWeight: fontWeight.bold,
  selectors: { ".dark &": { backgroundColor: vars.color.gray700 } },
})

export const text = style({ minWidth: 0, flex: 1 })

export const name = style({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  fontSize: fontSize.sm,
  fontWeight: fontWeight.semibold,
})

export const used = style({
  fontSize: fontSize.xs,
  color: vars.color.gray500,
  selectors: { ".dark &": { color: vars.color.gray400 } },
})

export const merge = style({
  border: "none",
  background: "transparent",
  padding: `${space.xs}`,
  fontSize: fontSize.md,
  color: vars.color.gray400,
  selectors: {
    "&:disabled": { color: vars.color.gray200 },
    ".dark &": { color: vars.color.gray500 },
    ".dark &:disabled": { color: vars.color.gray700 },
  },
})
