import { style } from "@vanilla-extract/css"

export const grid = style({
  display: "grid",
  gridTemplateColumns: "1fr 16px 1fr",
  rowGap: "0.75rem",
})

export const separator = style({
  height: "1px",
  width: "100%",
  alignSelf: "center",
  backgroundColor: "var(--color-gray-200)",
  opacity: 0.6,
  selectors: { ".dark &": { backgroundColor: "var(--color-gray-700)" } },
})
