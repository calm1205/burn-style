import { style, styleVariants } from "@vanilla-extract/css"

import { fontSize, media, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const nav = style({
  position: "fixed",
  right: 0,
  bottom: 0,
  left: 0,
  zIndex: 50,
  display: "flex",
  justifyContent: "space-around",
  backgroundColor: "color-mix(in srgb, white 85%, transparent)",
  paddingTop: `${space.sm}`,
  paddingBottom: `calc(env(safe-area-inset-bottom) + ${space.sm})`,
  backdropFilter: "blur(24px) saturate(1.5)",
  "@media": {
    [media.md]: { display: "none" },
  },
  selectors: {
    ".dark &": {
      backgroundColor: `color-mix(in srgb, ${vars.color.gray900} 85%, transparent)`,
    },
  },
})

export const link = style({
  display: "flex",
  flex: 1,
  flexDirection: "column",
  alignItems: "center",
  gap: `${space.xs}`,
  padding: `${space.xs}`,
  fontSize: fontSize.xs,
  fontWeight: fontWeight.semibold,
  letterSpacing: "0.025em",
  textDecoration: "none",
})

export const linkTone = styleVariants({
  active: { color: vars.color.primary },
  idle: {
    color: vars.color.gray400,
    selectors: { ".dark &": { color: vars.color.gray500 } },
  },
})

export const accent = style({
  display: "flex",
  width: "2rem",
  height: "2rem",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "9999px",
  backgroundColor: vars.color.primary,
  color: "white",
})

export const iconSlot = style({
  display: "flex",
  height: "1.75rem",
  alignItems: "center",
  justifyContent: "center",
})

export const iconSm = style({ width: "1rem", height: "1rem" })
export const iconMd = style({ width: "1.25rem", height: "1.25rem" })
