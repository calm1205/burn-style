import { style } from "@vanilla-extract/css"

import { fontSize, vars, space } from "@/shared/ui/theme.css"

export const form = style({
  margin: "0 auto",
  display: "flex",
  height: "100%",
  maxWidth: "42rem",
  flexDirection: "column",
  overflow: "hidden",
})

export const bar = style({
  display: "flex",
  flexShrink: 0,
  alignItems: "center",
  padding: `${space.sm} ${space.xl} 0`,
})

export const back = style({
  marginLeft: `calc(${space.xs} * -1)`,
  border: "none",
  background: "transparent",
  padding: `${space.xs}`,
  color: vars.color.gray500,
  selectors: {
    "&:hover": { color: vars.color.gray700 },
    ".dark &": { color: vars.color.gray400 },
    ".dark &:hover": { color: vars.color.gray200 },
  },
})

export const icon = style({ width: "1rem", height: "1rem" })

export const error = style({
  margin: `0 ${space.xl}`,
  flexShrink: 0,
  paddingBottom: `${space.xs}`,
  fontSize: fontSize.sm,
  color: "#dc2626",
  selectors: { ".dark &": { color: "#f87171" } },
})

export const scroll = style({ flex: 1, overflowY: "auto" })
