import { style } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const button = style({
  width: "100%",
  borderRadius: "0.75rem",
  border: "none",
  backgroundColor: vars.color.primary,
  padding: `${space.lg} ${space.lg}`,
  fontSize: fontSize.sm,
  fontWeight: fontWeight.bold,
  color: "white",
  boxShadow: "0 6px 18px rgba(47,116,208,0.32)",
  selectors: {
    "&:hover": { backgroundColor: vars.color.primaryHover },
    "&:disabled": { opacity: 0.5, boxShadow: "none" },
  },
})
