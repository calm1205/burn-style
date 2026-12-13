import { style } from "@vanilla-extract/css"

import { fontSize, space, fontWeight } from "@/shared/ui/theme.css"

export const button = style({
  marginTop: `${space.sm}`,
  display: "flex",
  width: "100%",
  alignItems: "center",
  justifyContent: "center",
  gap: `${space.sm}`,
  padding: `${space.sm} 0`,
  fontSize: fontSize.xs,
  fontWeight: fontWeight.semibold,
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
