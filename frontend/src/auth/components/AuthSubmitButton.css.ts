import { style } from "@vanilla-extract/css"

export const button = style({
  borderRadius: "0.75rem",
  border: "none",
  backgroundColor: "var(--color-primary)",
  padding: "0.75rem 0",
  fontSize: "0.875rem",
  fontWeight: 500,
  letterSpacing: "0.025em",
  color: "white",
  selectors: {
    "&:hover": { opacity: 0.8 },
    "&:disabled": { opacity: 0.5 },
  },
})
