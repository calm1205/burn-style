import { style } from "@vanilla-extract/css"

export const range = style({ display: "flex", alignItems: "center", gap: "0.5rem" })

export const box = style({
  display: "flex",
  minWidth: 0,
  flex: 1,
  alignItems: "center",
  gap: "0.25rem",
  borderRadius: "0.75rem",
  border: "1px solid var(--color-gray-200)",
  backgroundColor: "white",
  padding: "0.625rem 0.75rem",
  fontSize: "0.875rem",
  selectors: {
    ".dark &": {
      borderColor: "var(--color-gray-700)",
      backgroundColor: "var(--color-gray-800)",
    },
  },
})

export const muted = style({ color: "var(--color-gray-400)" })

export const input = style({
  width: "100%",
  background: "transparent",
  outline: "none",
  selectors: { ".dark &": { color: "var(--color-gray-100)" } },
})
