import { style } from "@vanilla-extract/css"

import { fontSize } from "../styles/theme.css"

export const trigger = style({
  display: "flex",
  width: "100%",
  alignItems: "center",
  gap: "0.5rem",
  borderRadius: "0.375rem",
  padding: "0.5rem 0.75rem",
  textAlign: "left",
  fontSize: fontSize.sm,
  color: "var(--color-gray-600)",
  background: "transparent",
  border: "none",
  selectors: {
    ".dark &": { color: "var(--color-gray-400)" },
    "&:hover": { backgroundColor: "var(--color-gray-50)", color: "var(--color-gray-900)" },
    ".dark &:hover": { backgroundColor: "var(--color-gray-700)", color: "var(--color-gray-100)" },
  },
})

export const icon = style({ width: "1rem", height: "1rem", flexShrink: 0 })

export const name = style({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
})

export const content = style({
  borderRadius: "0.75rem",
  border: "1px solid var(--color-gray-100)",
  backgroundColor: "white",
  padding: "0.25rem",
  boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
  selectors: {
    ".dark &": {
      borderColor: "var(--color-gray-700)",
      backgroundColor: "var(--color-gray-800)",
    },
  },
})

export const logout = style({
  display: "flex",
  width: "100%",
  alignItems: "center",
  gap: "0.5rem",
  borderRadius: "0.25rem",
  padding: "0.5rem 0.75rem",
  textAlign: "left",
  fontSize: fontSize.sm,
  color: "#dc2626",
  background: "transparent",
  border: "none",
  selectors: {
    ".dark &": { color: "#f87171" },
    "&:hover": { backgroundColor: "var(--color-gray-50)" },
    ".dark &:hover": { backgroundColor: "var(--color-gray-700)" },
  },
})
