import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const input = style({
  cursor: "pointer",
  background: "transparent",
  fontSize: fontSize.xs,
  fontWeight: 500,
  color: "var(--color-gray-400)",
  fontVariantNumeric: "tabular-nums",
  outline: "none",
  selectors: {
    "&::-webkit-calendar-picker-indicator": { display: "none" },
    ".dark &": { color: "var(--color-gray-500)" },
  },
})
