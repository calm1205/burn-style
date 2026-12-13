import { style } from "@vanilla-extract/css"

import { heading } from "@/shared/ui/controls.css"
import { fontSize, vars, space, fontWeight } from "@/shared/ui/theme.css"

export const fields = style({
  flex: 1,
  overflowY: "auto",
  padding: `${space.xl} ${space.xl} ${space["4xl"]}`,
})

export const previewWrap = style({
  display: "flex",
  justifyContent: "center",
  padding: `${space.xl} 0`,
})

export const preview = style({
  display: "flex",
  width: "5.25rem",
  height: "5.25rem",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "1.5rem",
  border: `1px solid ${vars.color.gray200}`,
  backgroundColor: "white",
  fontSize: fontSize["3xl"],
  fontWeight: fontWeight.bold,
  selectors: {
    ".dark &": {
      borderColor: vars.color.gray700,
      backgroundColor: vars.color.gray800,
    },
  },
})

export const label = style([heading, { marginBottom: `${space.sm}` }])

export const previewName = style({
  marginBottom: `${space["2xl"]}`,
  textAlign: "center",
  fontSize: fontSize.sm,
  fontWeight: fontWeight.semibold,
})

export const nameInput = style({
  width: "100%",
  borderRadius: "0.75rem",
  border: `1px solid ${vars.color.gray200}`,
  backgroundColor: "white",
  padding: `${space.md} ${space.lg}`,
  fontSize: fontSize.md,
  outline: "none",
  selectors: {
    "&:focus": {
      boxShadow: `0 0 0 2px color-mix(in srgb, ${vars.color.primary} 20%, transparent)`,
    },
    ".dark &": {
      borderColor: vars.color.gray700,
      backgroundColor: vars.color.gray800,
      color: vars.color.gray100,
    },
  },
})

export const deleteButton = style({
  marginTop: `${space["3xl"]}`,
  width: "100%",
  borderRadius: "0.75rem",
  border: "1px solid #fecaca",
  background: "transparent",
  padding: `${space.md} 0`,
  fontSize: fontSize.sm,
  fontWeight: fontWeight.semibold,
  color: "#dc2626",
  selectors: {
    "&:disabled": { opacity: 0.5 },
    ".dark &": { borderColor: "rgb(127 29 29 / 0.5)", color: "#f87171" },
  },
})
