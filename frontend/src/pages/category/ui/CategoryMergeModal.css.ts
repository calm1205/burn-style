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
  display: "flex",
  maxHeight: "70%",
  width: "100%",
  maxWidth: "24rem",
  flexDirection: "column",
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

export const list = style({
  margin: `${space.md} calc(${space.sm} * -1) 0`,
  flex: 1,
  overflowY: "auto",
})

export const target = style({
  display: "flex",
  width: "100%",
  alignItems: "center",
  gap: `${space.md}`,
  border: "none",
  borderRadius: "0.5rem",
  background: "transparent",
  padding: `${space.md} ${space.md}`,
  textAlign: "left",
  selectors: {
    "&:hover": { backgroundColor: vars.color.gray50 },
    "&:disabled": { opacity: 0.5 },
    ".dark &:hover": { backgroundColor: vars.color.gray700 },
  },
})

export const glyph = style({
  display: "flex",
  width: "2rem",
  height: "2rem",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "0.5rem",
  backgroundColor: vars.color.gray100,
  fontSize: fontSize.sm,
  selectors: { ".dark &": { backgroundColor: vars.color.gray700 } },
})

export const name = style({ flex: 1, fontSize: fontSize.sm, fontWeight: fontWeight.semibold })

export const count = style({
  fontSize: fontSize.xs,
  color: vars.color.gray400,
  selectors: { ".dark &": { color: vars.color.gray500 } },
})

export const cancel = style({
  marginTop: `${space.md}`,
  border: "none",
  borderRadius: "0.5rem",
  backgroundColor: vars.color.gray100,
  padding: `${space.md} ${space.md}`,
  fontSize: fontSize.sm,
  fontWeight: fontWeight.semibold,
  color: vars.color.gray700,
  selectors: {
    ".dark &": {
      backgroundColor: vars.color.gray700,
      color: vars.color.gray200,
    },
  },
})
