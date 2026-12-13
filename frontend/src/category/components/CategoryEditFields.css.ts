import { style } from "@vanilla-extract/css"

import { heading } from "../../common/styles/controls.css"
import { fontSize } from "../../common/styles/theme.css"

export const fields = style({ flex: 1, overflowY: "auto", padding: "1.25rem 1.25rem 2.5rem" })

export const previewWrap = style({
  display: "flex",
  justifyContent: "center",
  padding: "1.25rem 0",
})

export const preview = style({
  display: "flex",
  width: "5.25rem",
  height: "5.25rem",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "1.5rem",
  border: "1px solid var(--color-gray-200)",
  backgroundColor: "white",
  fontSize: fontSize.displayMd,
  fontWeight: 700,
  selectors: {
    ".dark &": {
      borderColor: "var(--color-gray-700)",
      backgroundColor: "var(--color-gray-800)",
    },
  },
})

export const label = style([heading, { marginBottom: "0.5rem" }])

export const previewName = style({
  marginBottom: "1.5rem",
  textAlign: "center",
  fontSize: fontSize.sm,
  fontWeight: 600,
})

export const nameInput = style({
  width: "100%",
  borderRadius: "0.75rem",
  border: "1px solid var(--color-gray-200)",
  backgroundColor: "white",
  padding: "0.75rem 0.875rem",
  fontSize: fontSize.md,
  outline: "none",
  selectors: {
    "&:focus": {
      boxShadow: "0 0 0 2px color-mix(in srgb, var(--color-primary) 20%, transparent)",
    },
    ".dark &": {
      borderColor: "var(--color-gray-700)",
      backgroundColor: "var(--color-gray-800)",
      color: "var(--color-gray-100)",
    },
  },
})

export const deleteButton = style({
  marginTop: "2rem",
  width: "100%",
  borderRadius: "0.75rem",
  border: "1px solid #fecaca",
  background: "transparent",
  padding: "0.75rem 0",
  fontSize: fontSize.sm,
  fontWeight: 600,
  color: "#dc2626",
  selectors: {
    "&:disabled": { opacity: 0.5 },
    ".dark &": { borderColor: "rgb(127 29 29 / 0.5)", color: "#f87171" },
  },
})
