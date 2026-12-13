import { style, styleVariants } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

const base = style({
  position: "relative",
  display: "flex",
  width: "2.5rem",
  height: "2.5rem",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "0.75rem",
  border: "1px solid",
})

export const button = styleVariants({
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
      color: "var(--color-gray-500)",
      selectors: {
        ".dark &": {
          borderColor: "var(--color-gray-700)",
          backgroundColor: "var(--color-gray-800)",
          color: "var(--color-gray-400)",
        },
      },
    },
  ],
})

export const icon = style({ width: "1rem", height: "1rem" })

export const badge = style({
  position: "absolute",
  top: "-0.375rem",
  right: "-0.375rem",
  display: "flex",
  width: "1rem",
  height: "1rem",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "9999px",
  backgroundColor: "var(--color-primary)",
  fontSize: fontSize.xs,
  fontWeight: 700,
  color: "white",
  boxShadow: "0 0 0 2px var(--color-gray-50)",
  selectors: { ".dark &": { boxShadow: "0 0 0 2px var(--color-gray-900)" } },
})
