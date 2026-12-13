import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const empty = style({
  flexShrink: 0,
  padding: "1.5rem 0",
  textAlign: "center",
  fontSize: fontSize.sm,
  color: "var(--color-gray-400)",
  selectors: { ".dark &": { color: "var(--color-gray-500)" } },
})

export const list = style({
  minHeight: 0,
  flex: 1,
  overflowY: "auto",
  paddingBottom: "0.5rem",
  margin: 0,
  paddingLeft: 0,
  listStyle: "none",
})

export const item = style({
  borderTop: "1px solid var(--color-gray-100)",
  selectors: {
    "&:first-child": { borderTop: "none" },
    ".dark &": { borderTopColor: "var(--color-gray-700)" },
    ".dark &:first-child": { borderTop: "none" },
  },
})

export const row = style({
  display: "grid",
  width: "100%",
  gridTemplateColumns: "22px 1fr auto",
  alignItems: "center",
  gap: "0.5rem",
  padding: "0.5rem 0",
  textAlign: "left",
  background: "transparent",
  border: "none",
  color: "inherit",
})

export const glyph = style({
  textAlign: "center",
  fontSize: fontSize.md,
  lineHeight: 1,
  color: "var(--color-gray-500)",
  selectors: { ".dark &": { color: "var(--color-gray-400)" } },
})

export const body = style({ minWidth: 0 })

export const name = style({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  fontSize: fontSize.sm,
  fontWeight: 500,
})

export const meta = style({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  fontSize: fontSize.xs,
  color: "var(--color-gray-400)",
  selectors: { ".dark &": { color: "var(--color-gray-500)" } },
})

export const amount = style({
  fontSize: fontSize.sm,
  fontWeight: 500,
  fontVariantNumeric: "tabular-nums",
})
