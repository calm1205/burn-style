import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const card = style({
  overflow: "hidden",
  borderRadius: "1rem",
  border: `1px solid ${vars.color.gray200}`,
  backgroundColor: "white",
  selectors: {
    ".dark &": {
      borderColor: vars.color.gray700,
      backgroundColor: vars.color.gray800,
    },
  },
})

export const row = style({
  display: "flex",
  width: "100%",
  alignItems: "center",
  gap: `${space.md}`,
  border: "none",
  background: "transparent",
  padding: `${space.lg} ${space.lg}`,
  textAlign: "left",
  selectors: {
    "&:hover": { backgroundColor: vars.color.gray50 },
    ".dark &:hover": {
      backgroundColor: `color-mix(in srgb, ${vars.color.gray700} 40%, transparent)`,
    },
  },
})

export const danger = style({
  display: "flex",
  width: "100%",
  alignItems: "center",
  gap: `${space.md}`,
  border: "none",
  borderTop: `1px solid ${vars.color.gray100}`,
  background: "transparent",
  padding: `${space.lg} ${space.lg}`,
  textAlign: "left",
  color: "#dc2626",
  selectors: {
    "&:hover": { backgroundColor: "#fef2f2" },
    "&:disabled": { opacity: 0.5 },
    ".dark &": { borderTopColor: vars.color.gray700, color: "#f87171" },
    ".dark &:hover": { backgroundColor: "rgb(69 10 10 / 0.3)" },
  },
})

export const iconSlot = style({
  display: "flex",
  width: "2rem",
  height: "2rem",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "0.5rem",
  backgroundColor: vars.color.gray100,
  color: vars.color.gray500,
  selectors: {
    ".dark &": {
      backgroundColor: vars.color.gray700,
      color: vars.color.gray400,
    },
  },
})

export const dangerIcon = style({
  display: "flex",
  width: "2rem",
  height: "2rem",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "0.5rem",
  backgroundColor: "#fef2f2",
  color: "#dc2626",
  selectors: {
    ".dark &": { backgroundColor: "rgb(69 10 10 / 0.4)", color: "#f87171" },
  },
})

export const icon = style({ width: "1rem", height: "1rem" })

export const labelWrap = style({ minWidth: 0, flex: 1 })

export const label = style({ fontSize: fontSize.sm, fontWeight: fontWeight.semibold })
