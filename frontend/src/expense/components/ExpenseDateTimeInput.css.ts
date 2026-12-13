import { style } from "@vanilla-extract/css"

export const input = style({
  cursor: "pointer",
  background: "transparent",
  fontSize: "11px",
  fontWeight: 500,
  color: "var(--color-gray-400)",
  fontVariantNumeric: "tabular-nums",
  outline: "none",
  selectors: {
    "&::-webkit-calendar-picker-indicator": { display: "none" },
    ".dark &": { color: "var(--color-gray-500)" },
  },
})
