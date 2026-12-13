import { style } from "@vanilla-extract/css"

export const card = style({
  overflow: "hidden",
  borderRadius: "1rem",
  border: "1px solid var(--color-gray-200)",
  backgroundColor: "white",
  selectors: {
    ".dark &": {
      borderColor: "var(--color-gray-700)",
      backgroundColor: "var(--color-gray-800)",
    },
  },
})

export const file = style({ display: "none" })
