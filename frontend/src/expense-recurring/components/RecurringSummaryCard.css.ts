import { style } from "@vanilla-extract/css"

export const card = style({ padding: "1.5rem" })

export const caption = style({
  fontSize: "0.75rem",
  color: "var(--color-gray-500)",
  selectors: { ".dark &": { color: "var(--color-gray-400)" } },
})

export const total = style({
  marginTop: "0.25rem",
  fontSize: "1.875rem",
  fontWeight: 300,
  letterSpacing: "-0.025em",
})
