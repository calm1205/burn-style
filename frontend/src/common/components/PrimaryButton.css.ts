import { style } from "@vanilla-extract/css"

import { fontSize } from "../styles/theme.css"

export const button = style({
  width: "100%",
  borderRadius: "0.75rem",
  border: "none",
  backgroundColor: "var(--color-primary)",
  padding: "0.875rem 1rem",
  fontSize: fontSize.sm,
  fontWeight: 700,
  color: "white",
  boxShadow: "0 6px 18px rgba(47,116,208,0.32)",
  selectors: {
    "&:hover": { backgroundColor: "var(--color-primary-hover)" },
    "&:disabled": { opacity: 0.5, boxShadow: "none" },
  },
})
