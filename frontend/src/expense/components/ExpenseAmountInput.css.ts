import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const row = style({
  display: "flex",
  alignItems: "baseline",
  justifyContent: "center",
  padding: "1.5rem 1.25rem 0",
})

export const yen = style({
  fontSize: fontSize.lg,
  fontWeight: 500,
  color: "var(--color-gray-500)",
  selectors: { ".dark &": { color: "var(--color-gray-400)" } },
})

export const input = style({
  width: "fit-content",
  minWidth: "1ch",
  maxWidth: "100%",
  flex: "0 1 auto",
  padding: "0 0.12em 0 0",
  background: "transparent",
  fontSize: fontSize.displayLg,
  fontWeight: 700,
  letterSpacing: "-0.05em",
  fontVariantNumeric: "tabular-nums",
  outline: "none",
  fieldSizing: "content",
  selectors: {
    "&::placeholder": { color: "var(--color-gray-300)" },
    ".dark &": { color: "var(--color-gray-100)" },
    ".dark &::placeholder": { color: "var(--color-gray-600)" },
  },
})
