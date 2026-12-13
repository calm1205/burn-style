import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const stack = style({ display: "flex", flexDirection: "column", padding: "1.5rem 0" })

export const block = style({ padding: "0 1.25rem" })

export const blockSpaced = style({ padding: "1.25rem 1.25rem 0" })

export const label = style({
  fontSize: fontSize.xs,
  fontWeight: 700,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "var(--color-gray-400)",
  selectors: { ".dark &": { color: "var(--color-gray-500)" } },
})

export const titleInput = style({
  marginTop: "0.25rem",
  width: "100%",
  background: "transparent",
  fontSize: fontSize.xl,
  fontWeight: 700,
  letterSpacing: "-0.025em",
  outline: "none",
  selectors: {
    "&::placeholder": { color: "var(--color-gray-300)" },
    ".dark &": { color: "var(--color-gray-100)" },
    ".dark &::placeholder": { color: "var(--color-gray-600)" },
  },
})

export const rule = style({
  marginTop: "0.5rem",
  height: "1px",
  backgroundColor: "var(--color-gray-200)",
  selectors: { ".dark &": { backgroundColor: "var(--color-gray-700)" } },
})

export const amountRow = style({
  marginTop: "0.25rem",
  display: "flex",
  alignItems: "baseline",
  gap: "0.25rem",
})

export const yen = style({
  fontSize: fontSize.lg,
  fontWeight: 500,
  color: "var(--color-gray-500)",
  selectors: { ".dark &": { color: "var(--color-gray-400)" } },
})

export const amountInput = style({
  flex: 1,
  background: "transparent",
  fontSize: fontSize.xl,
  fontWeight: 700,
  letterSpacing: "-0.05em",
  fontVariantNumeric: "tabular-nums",
  outline: "none",
  selectors: {
    "&::placeholder": { color: "var(--color-gray-300)" },
    ".dark &": { color: "var(--color-gray-100)" },
    ".dark &::placeholder": { color: "var(--color-gray-600)" },
  },
})

export const dateInput = style({
  marginTop: "0.25rem",
  width: "100%",
  cursor: "pointer",
  background: "transparent",
  fontSize: fontSize.md,
  fontWeight: 500,
  fontVariantNumeric: "tabular-nums",
  outline: "none",
  selectors: { ".dark &": { color: "var(--color-gray-100)" } },
})
