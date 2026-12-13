import { style } from "@vanilla-extract/css"

import { fontSize, vars, space } from "@/shared/ui/theme.css"

export const trigger = style({
  display: "flex",
  width: "100%",
  alignItems: "center",
  gap: `${space.sm}`,
  borderRadius: "0.375rem",
  padding: `${space.sm} ${space.md}`,
  textAlign: "left",
  fontSize: fontSize.sm,
  color: vars.color.gray600,
  background: "transparent",
  border: "none",
  selectors: {
    ".dark &": { color: vars.color.gray400 },
    "&:hover": { backgroundColor: vars.color.gray50, color: vars.color.gray900 },
    ".dark &:hover": { backgroundColor: vars.color.gray700, color: vars.color.gray100 },
  },
})

export const icon = style({ width: "1rem", height: "1rem", flexShrink: 0 })

export const name = style({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
})

export const content = style({
  borderRadius: "0.75rem",
  border: `1px solid ${vars.color.gray100}`,
  backgroundColor: "white",
  padding: `${space.xs}`,
  boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
  selectors: {
    ".dark &": {
      borderColor: vars.color.gray700,
      backgroundColor: vars.color.gray800,
    },
  },
})

export const logout = style({
  display: "flex",
  width: "100%",
  alignItems: "center",
  gap: `${space.sm}`,
  borderRadius: "0.25rem",
  padding: `${space.sm} ${space.md}`,
  textAlign: "left",
  fontSize: fontSize.sm,
  color: "#dc2626",
  background: "transparent",
  border: "none",
  selectors: {
    ".dark &": { color: "#f87171" },
    "&:hover": { backgroundColor: vars.color.gray50 },
    ".dark &:hover": { backgroundColor: vars.color.gray700 },
  },
})
