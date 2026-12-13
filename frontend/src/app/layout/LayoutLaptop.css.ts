import { style } from "@vanilla-extract/css"

import { fontSize, media, vars, space, fontWeight } from "@/shared/ui/theme.css"

const line = {
  borderColor: vars.color.gray100,
  selectors: { ".dark &": { borderColor: vars.color.gray700 } },
}

export const aside = style({
  display: "none",
  "@media": {
    [media.md]: {
      display: "flex",
      flexDirection: "column",
      width: "14rem",
    },
  },
  borderRight: `1px solid ${vars.color.gray100}`,
  backgroundColor: "white",
  selectors: {
    ".dark &": {
      borderRightColor: vars.color.gray700,
      backgroundColor: vars.color.gray800,
    },
  },
})

export const brand = style({
  padding: `${space.lg}`,
  fontWeight: fontWeight.bold,
  fontSize: fontSize.lg,
  borderBottom: "1px solid",
  ...line,
})

export const nav = style({
  display: "flex",
  flex: 1,
  flexDirection: "column",
  gap: `${space.xs}`,
  padding: `${space.sm}`,
})

export const link = style({
  display: "flex",
  alignItems: "center",
  gap: `${space.sm}`,
  borderRadius: "0.5rem",
  padding: `${space.sm} ${space.md}`,
  fontSize: fontSize.sm,
  fontWeight: fontWeight.medium,
  color: vars.color.gray600,
  textDecoration: "none",
  selectors: {
    ".dark &": { color: vars.color.gray400 },
    "&:hover": { backgroundColor: vars.color.gray50, color: vars.color.gray900 },
    ".dark &:hover": { backgroundColor: vars.color.gray700, color: vars.color.gray100 },
  },
})

export const linkActive = style({
  backgroundColor: vars.color.gray100,
  color: vars.color.gray900,
  selectors: {
    ".dark &": { backgroundColor: vars.color.gray700, color: vars.color.gray100 },
  },
})

export const icon = style({ width: "1rem", height: "1rem", flexShrink: 0 })

export const footer = style({
  padding: `${space.sm}`,
})
