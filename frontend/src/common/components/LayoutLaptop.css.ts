import { style } from "@vanilla-extract/css"

import { fontSize } from "../styles/theme.css"

const line = {
  borderColor: "var(--color-gray-100)",
  selectors: { ".dark &": { borderColor: "var(--color-gray-700)" } },
}

export const aside = style({
  display: "none",
  "@media": {
    "(min-width: 768px)": {
      display: "flex",
      flexDirection: "column",
      width: "14rem",
    },
  },
  borderRight: "1px solid var(--color-gray-100)",
  backgroundColor: "white",
  selectors: {
    ".dark &": {
      borderRightColor: "var(--color-gray-700)",
      backgroundColor: "var(--color-gray-800)",
    },
  },
})

export const brand = style({
  padding: "1rem",
  fontWeight: 700,
  fontSize: fontSize.lg,
  borderBottom: "1px solid",
  ...line,
})

export const nav = style({
  display: "flex",
  flex: 1,
  flexDirection: "column",
  gap: "0.25rem",
  padding: "0.5rem",
})

export const link = style({
  display: "flex",
  alignItems: "center",
  gap: "0.5rem",
  borderRadius: "0.5rem",
  padding: "0.5rem 0.75rem",
  fontSize: fontSize.sm,
  fontWeight: 500,
  color: "var(--color-gray-600)",
  textDecoration: "none",
  selectors: {
    ".dark &": { color: "var(--color-gray-400)" },
    "&:hover": { backgroundColor: "var(--color-gray-50)", color: "var(--color-gray-900)" },
    ".dark &:hover": { backgroundColor: "var(--color-gray-700)", color: "var(--color-gray-100)" },
  },
})

export const linkActive = style({
  backgroundColor: "var(--color-gray-100)",
  color: "var(--color-gray-900)",
  selectors: {
    ".dark &": { backgroundColor: "var(--color-gray-700)", color: "var(--color-gray-100)" },
  },
})

export const icon = style({ width: "1rem", height: "1rem", flexShrink: 0 })

export const footer = style({
  padding: "0.5rem",
})
