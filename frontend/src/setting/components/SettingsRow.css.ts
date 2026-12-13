import { style, styleVariants } from "@vanilla-extract/css"

import { fontSize } from "../../common/styles/theme.css"

export const row = style({
  display: "flex",
  width: "100%",
  alignItems: "center",
  gap: "0.75rem",
  border: "none",
  background: "transparent",
  padding: "0.875rem 1rem",
  textAlign: "left",
  selectors: {
    "&:hover": { backgroundColor: "var(--color-gray-50)" },
    "&:disabled": { opacity: 0.5 },
    ".dark &:hover": {
      backgroundColor: "color-mix(in srgb, var(--color-gray-700) 40%, transparent)",
    },
  },
})

export const divided = style({
  borderTop: "1px solid var(--color-gray-100)",
  selectors: { ".dark &": { borderTopColor: "var(--color-gray-700)" } },
})

const iconBase = style({
  display: "flex",
  width: "2rem",
  height: "2rem",
  flexShrink: 0,
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "0.5rem",
})

export const iconSlot = styleVariants({
  accent: [
    iconBase,
    {
      backgroundColor: "color-mix(in srgb, var(--color-primary) 10%, transparent)",
      color: "var(--color-primary)",
    },
  ],
  plain: [
    iconBase,
    {
      backgroundColor: "var(--color-gray-100)",
      color: "var(--color-gray-500)",
      selectors: {
        ".dark &": {
          backgroundColor: "var(--color-gray-700)",
          color: "var(--color-gray-400)",
        },
      },
    },
  ],
})

export const icon = style({ width: "1rem", height: "1rem" })

export const label = style({
  flex: 1,
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
  fontSize: fontSize.sm,
  fontWeight: 600,
})
