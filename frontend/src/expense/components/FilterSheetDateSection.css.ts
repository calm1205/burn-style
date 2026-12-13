import { style } from "@vanilla-extract/css"

export const presets = style({
  marginBottom: "0.5rem",
  display: "flex",
  flexWrap: "wrap",
  gap: "0.5rem",
})

export const range = style({ display: "flex", alignItems: "center", gap: "0.5rem" })

export const dash = style({ flexShrink: 0, color: "var(--color-gray-400)" })
