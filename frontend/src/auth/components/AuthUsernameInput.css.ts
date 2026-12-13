import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const field = style({ display: "flex", flexDirection: "column", gap: "0.25rem" })

export const label = style({
  fontSize: fontSize.xs,
  color: "var(--color-gray-500)",
  selectors: { ".dark &": { color: "var(--color-gray-400)" } },
})

export const wrap = style({ position: "relative" })

export const input = style({
  width: "100%",
  border: "none",
  borderBottom: "1px solid var(--color-gray-300)",
  background: "transparent",
  padding: "0.75rem 0.25rem",
  outline: "none",
  selectors: {
    "&:focus": { borderBottomColor: "var(--color-primary)" },
    "&:disabled": { opacity: 0.5 },
    ".dark &": { borderBottomColor: "var(--color-gray-600)", color: "var(--color-gray-100)" },
  },
})

export const inputWithClear = style({ paddingRight: "2rem" })

export const clear = style({
  position: "absolute",
  top: "50%",
  right: "0.25rem",
  transform: "translateY(-50%)",
  padding: "0.25rem",
  color: "var(--color-gray-400)",
  background: "transparent",
  border: "none",
  selectors: {
    "&:hover": { color: "var(--color-gray-600)" },
    ".dark &": { color: "var(--color-gray-500)" },
    ".dark &:hover": { color: "#d1d5db" },
  },
})

export const clearIcon = style({ width: "0.875rem", height: "0.875rem" })
