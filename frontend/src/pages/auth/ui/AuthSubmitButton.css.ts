import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const button = style({
  borderRadius: "0.75rem",
  border: "none",
  backgroundColor: vars.color.primary,
  padding: `${space.md} 0`,
  fontSize: fontSize.sm,
  fontWeight: fontWeight.medium,
  letterSpacing: "0.025em",
  color: "white",
  selectors: {
    "&:hover": { opacity: 0.8 },
    "&:disabled": { opacity: 0.5 },
  },
})
