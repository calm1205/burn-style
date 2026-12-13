import { style } from "@vanilla-extract/css"

import { fontSize } from "./theme.css"

export const headingRow = style({
  marginBottom: "0.5rem",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
})

export const heading = style({
  fontSize: fontSize.xs,
  fontWeight: 700,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "var(--color-gray-500)",
  selectors: { ".dark &": { color: "var(--color-gray-400)" } },
})

export const clear = style({
  border: "none",
  background: "transparent",
  padding: 0,
  fontSize: fontSize.xs,
  color: "var(--color-gray-400)",
})

export const wrap = style({ display: "flex", flexWrap: "wrap", gap: "0.5rem" })

export const pill = style({
  display: "inline-flex",
  alignItems: "center",
  gap: "0.375rem",
  borderRadius: "9999px",
  border: "1px solid transparent",
  padding: "0.375rem 0.75rem",
  fontSize: fontSize.xs,
  fontWeight: 600,
  background: "transparent",
})

export const pillOn = style({
  borderColor: "var(--color-primary)",
  backgroundColor: "var(--color-primary)",
  color: "white",
})

export const pillOff = style({
  borderColor: "var(--color-gray-200)",
  backgroundColor: "white",
  color: "var(--color-gray-700)",
  selectors: {
    ".dark &": {
      borderColor: "var(--color-gray-700)",
      backgroundColor: "var(--color-gray-800)",
      color: "var(--color-gray-200)",
    },
  },
})

export const field = style({
  minWidth: 0,
  flex: 1,
  borderRadius: "0.75rem",
  border: "1px solid var(--color-gray-200)",
  backgroundColor: "white",
  padding: "0.625rem 0.75rem",
  fontSize: fontSize.sm,
  outline: "none",
  selectors: {
    "&:focus": { boxShadow: "0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent)" },
    ".dark &": {
      borderColor: "var(--color-gray-700)",
      backgroundColor: "var(--color-gray-800)",
      color: "var(--color-gray-100)",
    },
  },
})

export const error = style({
  marginTop: "1rem",
  fontSize: fontSize.sm,
  color: "#dc2626",
  selectors: { ".dark &": { color: "#f87171" } },
})
