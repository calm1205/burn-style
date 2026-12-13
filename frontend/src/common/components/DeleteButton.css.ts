import { style } from "@vanilla-extract/css"

import { fontSize } from "../styles/theme.css"

export const button = style({
  marginTop: "0.5rem",
  display: "flex",
  width: "100%",
  alignItems: "center",
  justifyContent: "center",
  gap: "0.375rem",
  padding: "0.5rem 0",
  fontSize: fontSize.xs,
  fontWeight: 600,
  color: "#ef4444",
  background: "transparent",
  border: "none",
  selectors: {
    "&:hover": { color: "#dc2626" },
    ".dark &": { color: "#f87171" },
    ".dark &:hover": { color: "#fca5a5" },
    "&:disabled": { opacity: 0.5 },
  },
})

export const icon = style({ width: "0.875rem", height: "0.875rem" })
