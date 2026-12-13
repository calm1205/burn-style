import { style, styleVariants } from "@vanilla-extract/css"

import { fontSize } from "../styles/theme.css"

export const nav = style({
  position: "fixed",
  right: 0,
  bottom: 0,
  left: 0,
  zIndex: 50,
  display: "flex",
  justifyContent: "space-around",
  backgroundColor: "color-mix(in srgb, white 85%, transparent)",
  paddingTop: "0.5rem",
  paddingBottom: "calc(env(safe-area-inset-bottom) + 0.5rem)",
  backdropFilter: "blur(24px) saturate(1.5)",
  "@media": {
    "(min-width: 768px)": { display: "none" },
  },
  selectors: {
    ".dark &": {
      backgroundColor: "color-mix(in srgb, var(--color-gray-900) 85%, transparent)",
    },
  },
})

export const link = style({
  display: "flex",
  flex: 1,
  flexDirection: "column",
  alignItems: "center",
  gap: "0.25rem",
  padding: "0.25rem",
  fontSize: fontSize.xs,
  fontWeight: 600,
  letterSpacing: "0.025em",
  textDecoration: "none",
})

export const linkTone = styleVariants({
  active: { color: "var(--color-primary)" },
  idle: {
    color: "var(--color-gray-400)",
    selectors: { ".dark &": { color: "var(--color-gray-500)" } },
  },
})

export const accent = style({
  display: "flex",
  width: "2rem",
  height: "2rem",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "9999px",
  backgroundColor: "var(--color-primary)",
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
