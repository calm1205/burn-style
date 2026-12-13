import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const row = style({
  display: "flex",
  alignItems: "center",
  gap: `${space.lg}`,
  padding: `${space.sm} ${space.sm} 0`,
})

export const body = style({ minWidth: 0, flex: 1 })

export const editRow = style({ display: "flex", alignItems: "center", gap: `${space.sm}` })

export const nameInput = style({
  minWidth: 0,
  flex: 1,
  border: "none",
  borderBottom: `1px solid ${vars.color.gray300}`,
  padding: `${space.xs} ${space.xs}`,
  fontSize: fontSize.lg,
  fontWeight: fontWeight.bold,
  letterSpacing: "-0.025em",
  outline: "none",
  selectors: {
    "&:focus": { borderBottomColor: vars.color.primary },
    ".dark &": {
      borderBottomColor: vars.color.gray600,
      background: "transparent",
      color: vars.color.gray100,
    },
  },
})

export const save = style({
  border: "none",
  background: "transparent",
  padding: 0,
  color: vars.color.primary,
  selectors: {
    "&:hover": { color: vars.color.primaryHover },
    "&:disabled": { opacity: 0.5 },
  },
})

export const cancel = style({
  border: "none",
  background: "transparent",
  padding: 0,
  color: vars.color.gray400,
  selectors: {
    "&:hover": { color: vars.color.gray600 },
    "&:disabled": { opacity: 0.5 },
    ".dark &": { color: vars.color.gray500 },
    ".dark &:hover": { color: vars.color.gray300 },
  },
})

export const display = style({
  display: "flex",
  width: "100%",
  alignItems: "center",
  gap: `${space.sm}`,
  border: "none",
  background: "transparent",
  padding: 0,
  textAlign: "left",
})

export const name = style({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  fontSize: fontSize.lg,
  fontWeight: fontWeight.bold,
  letterSpacing: "-0.025em",
})

export const icon = style({ width: "1rem", height: "1rem" })

export const pencil = style({
  width: "0.875rem",
  height: "0.875rem",
  flexShrink: 0,
  color: vars.color.gray400,
  selectors: { ".dark &": { color: vars.color.gray500 } },
})
