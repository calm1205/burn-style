import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const page = style({
  display: "flex",
  minHeight: "100dvh",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: vars.color.gray50,
  padding: `0 ${space.lg}`,
  selectors: {
    ".dark &": { backgroundColor: vars.color.gray900, color: vars.color.gray100 },
  },
})

export const form = style({
  display: "flex",
  width: "100%",
  maxWidth: "24rem",
  flexDirection: "column",
  gap: `${space["3xl"]}`,
})

export const title = style({
  textAlign: "center",
  fontSize: fontSize["2xl"],
  fontWeight: fontWeight.light,
  letterSpacing: "-0.025em",
})

export const fields = style({ display: "flex", flexDirection: "column", gap: `${space["2xl"]}` })

export const error = style({
  textAlign: "center",
  fontSize: fontSize.sm,
  color: "#dc2626",
  selectors: { ".dark &": { color: "#f87171" } },
})

export const footer = style({
  textAlign: "center",
  fontSize: fontSize.sm,
  color: vars.color.gray500,
  selectors: { ".dark &": { color: vars.color.gray400 } },
})

export const link = style({
  color: vars.color.primary,
  textDecoration: "underline",
  textUnderlineOffset: "4px",
  selectors: { "&:hover": { opacity: 0.7 } },
})
