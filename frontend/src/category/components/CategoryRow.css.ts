import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const row = style({
  display: "flex",
  alignItems: "center",
  gap: "0.75rem",
  backgroundColor: "white",
  padding: "0.75rem 0.875rem",
  selectors: { ".dark &": { backgroundColor: "var(--color-gray-800)" } },
})

export const moves = style({ display: "flex", flexDirection: "column" })

export const move = style({
  border: "none",
  background: "transparent",
  padding: "0.125rem",
  color: "var(--color-gray-400)",
  selectors: {
    "&:disabled": { color: "var(--color-gray-200)" },
    ".dark &": { color: "var(--color-gray-500)" },
    ".dark &:disabled": { color: "var(--color-gray-700)" },
  },
})

export const icon = style({ width: "1rem", height: "1rem" })

export const main = style({
  display: "flex",
  minWidth: 0,
  flex: 1,
  alignItems: "center",
  gap: "0.75rem",
  border: "none",
  background: "transparent",
  padding: 0,
  textAlign: "left",
})

export const glyph = style({
  display: "flex",
  width: "2.25rem",
  height: "2.25rem",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "0.75rem",
  backgroundColor: "var(--color-gray-100)",
  fontSize: fontSize.md,
  fontWeight: 700,
  selectors: { ".dark &": { backgroundColor: "var(--color-gray-700)" } },
})

export const text = style({ minWidth: 0, flex: 1 })

export const name = style({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  fontSize: fontSize.sm,
  fontWeight: 600,
})

export const used = style({
  fontSize: fontSize.xs,
  color: "var(--color-gray-500)",
  selectors: { ".dark &": { color: "var(--color-gray-400)" } },
})

export const merge = style({
  border: "none",
  background: "transparent",
  padding: "0.25rem",
  fontSize: fontSize.md,
  color: "var(--color-gray-400)",
  selectors: {
    "&:disabled": { color: "var(--color-gray-200)" },
    ".dark &": { color: "var(--color-gray-500)" },
    ".dark &:disabled": { color: "var(--color-gray-700)" },
  },
})
