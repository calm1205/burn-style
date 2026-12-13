import { style } from "@vanilla-extract/css"

import { fontSize } from "../styles/theme.css"

export const shell = style({
  display: "flex",
  height: "100vh",
  backgroundColor: "var(--color-gray-50)",
  color: "var(--color-gray-900)",
  selectors: {
    ".dark &": {
      backgroundColor: "var(--color-gray-900)",
      color: "var(--color-gray-100)",
    },
  },
})

export const mainColumn = style({
  display: "flex",
  flex: 1,
  flexDirection: "column",
  overflow: "hidden",
})

export const main = style({
  flex: 1,
  overflowY: "auto",
  paddingTop: "calc(env(safe-area-inset-top) + 0.5rem)",
  paddingBottom: "calc(env(safe-area-inset-bottom) + 5rem)",
  "@media": {
    "(min-width: 768px)": {
      paddingTop: "1.5rem",
      paddingBottom: 0,
    },
  },
})

export const focusShim = style({
  position: "fixed",
  top: 0,
  left: 0,
  zIndex: 50,
  height: "1px",
  width: "1px",
  fontSize: fontSize.md,
  opacity: 0.01,
})
