import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const row = style({
  display: "flex",
  alignItems: "center",
  gap: "0.875rem",
  padding: "0.5rem 0.5rem 0",
})

export const body = style({ minWidth: 0, flex: 1 })

export const editRow = style({ display: "flex", alignItems: "center", gap: "0.5rem" })

export const nameInput = style({
  minWidth: 0,
  flex: 1,
  border: "none",
  borderBottom: "1px solid var(--color-gray-300)",
  padding: "0.125rem 0.25rem",
  fontSize: fontSize.lg,
  fontWeight: 700,
  letterSpacing: "-0.025em",
  outline: "none",
  selectors: {
    "&:focus": { borderBottomColor: "var(--color-primary)" },
    ".dark &": {
      borderBottomColor: "var(--color-gray-600)",
      background: "transparent",
      color: "var(--color-gray-100)",
    },
  },
})

export const save = style({
  border: "none",
  background: "transparent",
  padding: 0,
  color: "var(--color-primary)",
  selectors: {
    "&:hover": { color: "var(--color-primary-hover)" },
    "&:disabled": { opacity: 0.5 },
  },
})

export const cancel = style({
  border: "none",
  background: "transparent",
  padding: 0,
  color: "var(--color-gray-400)",
  selectors: {
    "&:hover": { color: "var(--color-gray-600)" },
    "&:disabled": { opacity: 0.5 },
    ".dark &": { color: "var(--color-gray-500)" },
    ".dark &:hover": { color: "var(--color-gray-300)" },
  },
})

export const display = style({
  display: "flex",
  width: "100%",
  alignItems: "center",
  gap: "0.5rem",
  border: "none",
  background: "transparent",
  padding: 0,
  textAlign: "left",
})

export const name = style({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  fontSize: fontSize.lg,
  fontWeight: 700,
  letterSpacing: "-0.025em",
})

export const icon = style({ width: "1rem", height: "1rem" })

export const pencil = style({
  width: "0.875rem",
  height: "0.875rem",
  flexShrink: 0,
  color: "var(--color-gray-400)",
  selectors: { ".dark &": { color: "var(--color-gray-500)" } },
})
