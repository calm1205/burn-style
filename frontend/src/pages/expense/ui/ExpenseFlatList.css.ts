import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const empty = style({
  flexShrink: 0,
  padding: `${space["2xl"]} 0`,
  textAlign: "center",
  fontSize: fontSize.sm,
  color: vars.color.gray400,
  selectors: { ".dark &": { color: vars.color.gray500 } },
})

export const list = style({
  minHeight: 0,
  flex: 1,
  overflowY: "auto",
  paddingBottom: `${space.sm}`,
  margin: 0,
  paddingLeft: 0,
  listStyle: "none",
})

export const item = style({
  borderTop: `1px solid ${vars.color.gray100}`,
  selectors: {
    "&:first-child": { borderTop: "none" },
    ".dark &": { borderTopColor: vars.color.gray700 },
    ".dark &:first-child": { borderTop: "none" },
  },
})

export const row = style({
  display: "grid",
  width: "100%",
  gridTemplateColumns: "22px 1fr auto",
  alignItems: "center",
  gap: `${space.sm}`,
  padding: `${space.sm} 0`,
  textAlign: "left",
  background: "transparent",
  border: "none",
  color: "inherit",
})

export const glyph = style({
  textAlign: "center",
  fontSize: fontSize.md,
  lineHeight: 1,
  color: vars.color.gray500,
  selectors: { ".dark &": { color: vars.color.gray400 } },
})

export const body = style({ minWidth: 0 })

export const name = style({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  fontSize: fontSize.sm,
  fontWeight: fontWeight.medium,
})

export const meta = style({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  fontSize: fontSize.xs,
  color: vars.color.gray400,
  selectors: { ".dark &": { color: vars.color.gray500 } },
})

export const amount = style({
  fontSize: fontSize.sm,
  fontWeight: fontWeight.medium,
  fontVariantNumeric: "tabular-nums",
})
