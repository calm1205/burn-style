import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const overlay = style({
  position: "absolute",
  inset: 0,
  zIndex: 50,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "rgb(0 0 0 / 0.45)",
  padding: `${space["2xl"]}`,
})

export const panel = style({
  width: "100%",
  maxWidth: "20rem",
  borderRadius: "1rem",
  backgroundColor: "white",
  padding: `${space.xl}`,
  selectors: { ".dark &": { backgroundColor: vars.color.gray800 } },
})

export const title = style({ fontSize: fontSize.md, fontWeight: fontWeight.bold })

export const subtitle = style({
  marginTop: `${space.sm}`,
  fontSize: fontSize.xs,
  color: vars.color.gray500,
  selectors: { ".dark &": { color: vars.color.gray400 } },
})

export const actions = style({ marginTop: `${space.lg}`, display: "flex", gap: `${space.sm}` })

export const cancel = style({
  flex: 1,
  border: "none",
  borderRadius: "0.5rem",
  backgroundColor: vars.color.gray100,
  padding: `${space.md} ${space.md}`,
  fontSize: fontSize.sm,
  fontWeight: fontWeight.semibold,
  color: vars.color.gray700,
  selectors: {
    ".dark &": { backgroundColor: vars.color.gray700, color: vars.color.gray200 },
  },
})

export const confirm = style({
  flex: 1,
  border: "none",
  borderRadius: "0.5rem",
  backgroundColor: "#dc2626",
  padding: `${space.md} ${space.md}`,
  fontSize: fontSize.sm,
  fontWeight: fontWeight.semibold,
  color: "white",
  selectors: { "&:disabled": { opacity: 0.5 } },
})
