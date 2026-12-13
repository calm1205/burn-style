import { globalStyle, style } from "@vanilla-extract/css"

export const list = style({
  overflow: "hidden",
  borderRadius: "1rem",
  border: "1px solid var(--color-gray-100)",
  backgroundColor: "white",
  selectors: {
    ".dark &": {
      borderColor: "var(--color-gray-700)",
      backgroundColor: "var(--color-gray-800)",
    },
  },
})

globalStyle(`${list} > * + *`, {
  borderTop: "1px solid var(--color-gray-100)",
})

globalStyle(`.dark ${list} > * + *`, {
  borderTopColor: "var(--color-gray-700)",
})
