import { style, styleVariants } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

const base = style({
  minHeight: "2.75rem",
  borderRadius: "0.75rem",
  border: "1px solid",
  padding: "0.75rem",
  textAlign: "center",
  fontSize: fontSize.sm,
  fontWeight: 600,
  transitionProperty: "color, background-color, border-color",
  transitionDuration: "150ms",
  transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
})

export const state = styleVariants({
  on: [
    base,
    {
      borderColor: "var(--color-primary)",
      backgroundColor: "var(--color-primary)",
      color: "white",
    },
  ],
  off: [
    base,
    {
      borderColor: "var(--color-gray-200)",
      backgroundColor: "white",
      color: "var(--color-gray-600)",
      selectors: {
        ".dark &": {
          borderColor: "var(--color-gray-700)",
          backgroundColor: "var(--color-gray-800)",
          color: "var(--color-gray-300)",
        },
      },
    },
  ],
})
