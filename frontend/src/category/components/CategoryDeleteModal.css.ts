import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const overlay = style({
  position: "absolute",
  inset: 0,
  zIndex: 50,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "rgb(0 0 0 / 0.45)",
  padding: "1.5rem",
})

export const panel = style({
  width: "100%",
  maxWidth: "20rem",
  borderRadius: "1rem",
  backgroundColor: "white",
  padding: "1.25rem",
  selectors: { ".dark &": { backgroundColor: "var(--color-gray-800)" } },
})

export const title = style({ fontSize: fontSize.md, fontWeight: 700 })

export const subtitle = style({
  marginTop: "0.375rem",
  fontSize: fontSize.xs,
  color: "var(--color-gray-500)",
  selectors: { ".dark &": { color: "var(--color-gray-400)" } },
})

export const actions = style({ marginTop: "1rem", display: "flex", gap: "0.5rem" })

export const cancel = style({
  flex: 1,
  border: "none",
  borderRadius: "0.5rem",
  backgroundColor: "var(--color-gray-100)",
  padding: "0.625rem 0.75rem",
  fontSize: fontSize.sm,
  fontWeight: 600,
  color: "var(--color-gray-700)",
  selectors: {
    ".dark &": { backgroundColor: "var(--color-gray-700)", color: "var(--color-gray-200)" },
  },
})

export const confirm = style({
  flex: 1,
  border: "none",
  borderRadius: "0.5rem",
  backgroundColor: "#dc2626",
  padding: "0.625rem 0.75rem",
  fontSize: fontSize.sm,
  fontWeight: 600,
  color: "white",
  selectors: { "&:disabled": { opacity: 0.5 } },
})
