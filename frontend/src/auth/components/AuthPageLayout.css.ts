import { style } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const page = style({
  display: "flex",
  minHeight: "100dvh",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "var(--color-gray-50)",
  padding: "0 1rem",
  selectors: {
    ".dark &": { backgroundColor: "var(--color-gray-900)", color: "var(--color-gray-100)" },
  },
})

export const form = style({
  display: "flex",
  width: "100%",
  maxWidth: "24rem",
  flexDirection: "column",
  gap: "2rem",
})

export const title = style({
  textAlign: "center",
  fontSize: fontSize.displaySm,
  fontWeight: 300,
  letterSpacing: "-0.025em",
})

export const fields = style({ display: "flex", flexDirection: "column", gap: "1.5rem" })

export const error = style({
  textAlign: "center",
  fontSize: fontSize.sm,
  color: "#dc2626",
  selectors: { ".dark &": { color: "#f87171" } },
})

export const footer = style({
  textAlign: "center",
  fontSize: fontSize.sm,
  color: "var(--color-gray-500)",
  selectors: { ".dark &": { color: "var(--color-gray-400)" } },
})

export const link = style({
  color: "var(--color-primary)",
  textDecoration: "underline",
  textUnderlineOffset: "4px",
  selectors: { "&:hover": { opacity: 0.7 } },
})
