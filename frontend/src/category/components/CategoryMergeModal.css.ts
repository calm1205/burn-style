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
  display: "flex",
  maxHeight: "70%",
  width: "100%",
  maxWidth: "24rem",
  flexDirection: "column",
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

export const list = style({
  margin: "0.75rem -0.5rem 0",
  flex: 1,
  overflowY: "auto",
})

export const target = style({
  display: "flex",
  width: "100%",
  alignItems: "center",
  gap: "0.625rem",
  border: "none",
  borderRadius: "0.5rem",
  background: "transparent",
  padding: "0.625rem 0.75rem",
  textAlign: "left",
  selectors: {
    "&:hover": { backgroundColor: "var(--color-gray-50)" },
    "&:disabled": { opacity: 0.5 },
    ".dark &:hover": { backgroundColor: "var(--color-gray-700)" },
  },
})

export const glyph = style({
  display: "flex",
  width: "2rem",
  height: "2rem",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "0.5rem",
  backgroundColor: "var(--color-gray-100)",
  fontSize: fontSize.sm,
  selectors: { ".dark &": { backgroundColor: "var(--color-gray-700)" } },
})

export const name = style({ flex: 1, fontSize: fontSize.sm, fontWeight: 600 })

export const count = style({
  fontSize: fontSize.xs,
  color: "var(--color-gray-400)",
  selectors: { ".dark &": { color: "var(--color-gray-500)" } },
})

export const cancel = style({
  marginTop: "0.75rem",
  border: "none",
  borderRadius: "0.5rem",
  backgroundColor: "var(--color-gray-100)",
  padding: "0.625rem 0.75rem",
  fontSize: fontSize.sm,
  fontWeight: 600,
  color: "var(--color-gray-700)",
  selectors: {
    ".dark &": {
      backgroundColor: "var(--color-gray-700)",
      color: "var(--color-gray-200)",
    },
  },
})
