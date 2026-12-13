import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const section = style({ flex: 1, overflowY: "auto", padding: "0 1rem 1.5rem" })

export const empty = style({
  padding: "2rem 0",
  textAlign: "center",
  fontSize: fontSize.sm,
  color: "var(--color-gray-400)",
  selectors: { ".dark &": { color: "var(--color-gray-500)" } },
})

export const add = style({
  marginTop: "0.75rem",
  display: "flex",
  width: "100%",
  alignItems: "center",
  justifyContent: "center",
  gap: "0.25rem",
  borderRadius: "1rem",
  border: "1px dashed var(--color-gray-300)",
  backgroundColor: "white",
  padding: "0.875rem 0",
  fontSize: fontSize.sm,
  fontWeight: 600,
  color: "var(--color-primary)",
  selectors: {
    ".dark &": {
      borderColor: "var(--color-gray-700)",
      backgroundColor: "var(--color-gray-800)",
    },
  },
})

export const icon = style({ width: "1rem", height: "1rem" })
