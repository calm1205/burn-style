import { style } from "@vanilla-extract/css"

export const dialog = style({
  margin: 0,
  height: "100%",
  maxHeight: "none",
  width: "100%",
  maxWidth: "none",
  backgroundColor: "var(--color-gray-50)",
  color: "var(--color-gray-900)",
  selectors: {
    "&::backdrop": { backgroundColor: "rgb(0 0 0 / 0.3)" },
    ".dark &": {
      backgroundColor: "var(--color-gray-900)",
      color: "var(--color-gray-100)",
    },
  },
})

export const column = style({ display: "flex", height: "100%", flexDirection: "column" })

export const body = style({
  display: "flex",
  flex: 1,
  flexDirection: "column",
  gap: "1.5rem",
  overflowY: "auto",
  padding: "1.25rem 1.25rem 6rem",
})

export const footer = style({ flexShrink: 0, padding: "0.5rem 1.25rem 2rem" })
