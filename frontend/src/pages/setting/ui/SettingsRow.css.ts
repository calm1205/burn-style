import { style, styleVariants } from "@vanilla-extract/css"

import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const row = style({
  display: "flex",
  width: "100%",
  alignItems: "center",
  gap: `${space.md}`,
  border: "none",
  background: "transparent",
  padding: `${space.lg} ${space.lg}`,
  textAlign: "left",
  selectors: {
    "&:hover": { backgroundColor: vars.color.gray50 },
    "&:disabled": { opacity: 0.5 },
    ".dark &:hover": {
      backgroundColor: `color-mix(in srgb, ${vars.color.gray700} 40%, transparent)`,
    },
  },
})

export const divided = style({
  borderTop: `1px solid ${vars.color.gray100}`,
  selectors: { ".dark &": { borderTopColor: vars.color.gray700 } },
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
      backgroundColor: `color-mix(in srgb, ${vars.color.primary} 10%, transparent)`,
      color: vars.color.primary,
    },
  ],
  plain: [
    iconBase,
    {
      backgroundColor: vars.color.gray100,
      color: vars.color.gray500,
      selectors: {
        ".dark &": {
          backgroundColor: vars.color.gray700,
          color: vars.color.gray400,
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
  fontWeight: fontWeight.semibold,
})
