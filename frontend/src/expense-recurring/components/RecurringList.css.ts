import { globalStyle, style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const card = style({
  overflow: "hidden",
  borderRadius: "1rem",
  backgroundColor: "white",
  boxShadow: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  selectors: { ".dark &": { backgroundColor: "var(--color-gray-800)" } },
})

export const list = style({})

globalStyle(`${list} > * + *`, {
  borderTop: "1px solid var(--color-gray-100)",
})

globalStyle(`.dark ${list} > * + *`, {
  borderTopColor: "var(--color-gray-700)",
})

export const row = style({
  display: "flex",
  width: "100%",
  alignItems: "center",
  gap: "0.75rem",
  border: "none",
  backgroundColor: "transparent",
  padding: "0.875rem 1.25rem",
  textAlign: "left",
  selectors: {
    "&:hover": { backgroundColor: "var(--color-gray-50)" },
    ".dark &:hover": { backgroundColor: "var(--color-gray-700)" },
  },
})

export const plus = style({
  display: "flex",
  width: "1.5rem",
  height: "1.5rem",
  alignItems: "center",
  justifyContent: "center",
  color: "var(--color-primary)",
})

export const icon = style({ width: "1rem", height: "1rem" })

export const addLabel = style({
  flex: 1,
  fontSize: fontSize.sm,
  fontWeight: 500,
  color: "var(--color-primary)",
})

export const body = style({ display: "flex", flex: 1, flexDirection: "column" })

export const title = style({
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
  fontSize: fontSize.sm,
  fontWeight: 500,
})

export const next = style({
  marginTop: "0.125rem",
  fontSize: fontSize.xs,
  color: "var(--color-gray-500)",
  selectors: { ".dark &": { color: "var(--color-gray-400)" } },
})

export const amountWrap = style({
  display: "flex",
  alignItems: "baseline",
  gap: "0.25rem",
  whiteSpace: "nowrap",
})

export const amount = style({ fontSize: fontSize.sm, fontWeight: 500 })

export const period = style({
  fontSize: fontSize.xs,
  color: "var(--color-gray-400)",
  selectors: { ".dark &": { color: "var(--color-gray-500)" } },
})
